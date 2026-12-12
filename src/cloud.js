import { initializeApp } from 'firebase/app';
import { getAuth, connectAuthEmulator, onAuthStateChanged, signInWithEmailAndPassword, signOut, getIdTokenResult } from 'firebase/auth';
import { accountAddress,loginSecret } from './login.js';
import { getFirestore, connectFirestoreEmulator, doc, runTransaction, onSnapshot, serverTimestamp, Timestamp } from 'firebase/firestore';
import { validateLegacy, prepareDraw } from './model.js';

// Public web app identifiers. These are not service-account credentials or private keys.
const config = {
  apiKey: 'AIzaSyCeBE8LfQL7Q9E1mHxuXTPNDhRO8RUZ7BM',
  authDomain: 'otoshidama-2027-991b2.firebaseapp.com',
  projectId: 'otoshidama-2027-991b2',
  appId: '1:401532808265:web:bb043f45ed389a08766398'
};
const emulator = ['localhost', '127.0.0.1'].includes(location.hostname) && new URLSearchParams(location.search).get('emulator') === '1';
const app = initializeApp(emulator ? { ...config, projectId: 'demo-otoshidama', apiKey: 'demo-key' } : config);
const auth = getAuth(app), db = getFirestore(app);
if (emulator) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
}
let ref = null, stop = () => {};
export function observeAccount(callback) {
  let check=0;
  return onAuthStateChanged(auth, async user => {
    const sequence=++check;
    stop(); stop = () => {};
    ref=null;
    if(user){
      try{
        const token=await getIdTokenResult(user);
        if(sequence!==check)return;
        if(token.claims.lotteryOperator!==true){await signOut(auth);return;}
      }catch{if(sequence===check)callback(null);return;}
    }
    ref = user ? doc(db, 'users', user.uid, 'state', 'current') : null;
    callback(user);
  });
}
export function observeState(callback, failure) {
  if (!ref) throw Error('ログインしてください。');
  stop = onSnapshot(ref, { includeMetadataChanges: true }, snap => {
    callback(snap.exists() ? snap.data() : null, !snap.metadata.fromCache && !snap.metadata.hasPendingWrites);
  }, failure);
}
export async function login(id,password){
  const credential=await signInWithEmailAndPassword(auth,accountAddress(id),await loginSecret(password));
  const token=await getIdTokenResult(credential.user);
  if(token.claims.lotteryOperator!==true){await signOut(auth);throw Object.assign(Error('IDとパスワードを確認してください。'),{code:'auth/not-authorized'});}
  return credential;
}
export const logout = () => signOut(auth);
export function toLegacy(s, current = 0) {
  return { version: 1, people: s.people, prizes: s.prizes, mode: s.mode,
    results: Object.values(s.results).map(r => ({ ...r, time: r.time.toMillis() })).sort((a,b) => a.time - b.time || a.person - b.person),
    paid: Object.keys(s.paid).filter(k => s.paid[k]).map(Number), current };
}
function requireOnline() {
  if (!ref || !auth.currentUser) throw Error('ログインしてください。');
  if (!navigator.onLine) throw Error('オフラインです。接続が戻ってから再試行してください。');
  return { ref, uid: auth.currentUser.uid };
}
export async function initializeState(legacy) {
  const v = validateLegacy(legacy), { ref: target, uid } = requireOnline();
  const canonical = { people:v.people.map(p=>({name:p.name.trim(),base:p.base})),prizes:v.prizes.map(p=>({label:p.label.trim(),bonus:p.bonus,slots:p.slots})),mode:v.mode,results:v.results,paid:v.paid };
  const digest = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(canonical)));
  const importId = Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
  const initial = {
    schemaVersion: 1, ownerId: uid, revision: 0, roundId: crypto.randomUUID(),
    createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
    people: v.people.map(p => ({ name: p.name.trim(), base: p.base })),
    prizes: v.prizes.map(p => ({ label: p.label.trim(), bonus: p.bonus, slots: p.slots })), mode: v.mode,
    results: {}, paid: {}, counts:[0,0,0], action: 'import', person: -1,
    phase:'migrating',importId,importCount:v.results.length
  };
  const canImport = await runTransaction(db, async tx => {
    const snap = await tx.get(target);
    if (snap.exists()) {
      const s=snap.data();
      if(s.phase==='ready')return false;
      if(s.importId!==importId)throw Error('別のデータを移行中です。移行を始めた端末または同じJSONから再開してください。');
      return true;
    }
    for(let group=0;group<6;group++)tx.set(doc(db,'users',uid,'validation',initial.roundId,'groups',String(group)),{updatedAt:serverTimestamp()});
    tx.set(target, initial);
    return true;
  });
  if(!canImport)return false;
  // Bounded transactions validate one legacy record at a time. A durable phase lock
  // prevents drawing until all records are imported; retries resume by person ID.
  for(const r of v.results){
    await runTransaction(db,async tx=>{
      const snap=await tx.get(target),s=snap.data();
      if(s.importId!==importId)throw Error('移行データが変わりました。');
      if(s.phase==='ready'||s.results[String(r.person)])return;
      tx.update(target,{results:{...s.results,[r.person]:{person:r.person,prize:r.prize,bonus:r.bonus,time:Timestamp.fromMillis(r.time)}},
        paid:v.paid.includes(r.person)?{...s.paid,[r.person]:true}:s.paid,
        counts:s.counts.map((n,i)=>n+(i===r.prize?1:0)),revision:s.revision+1,updatedAt:serverTimestamp(),action:'importResult',person:r.person});
    });
  }
  await runTransaction(db,async tx=>{
    const snap=await tx.get(target),s=snap.data();
    if(s.importId!==importId||Object.keys(s.results).length!==s.importCount)throw Error('移行が完了していません。同じデータから再開してください。');
    if(s.phase==='ready')return;
    tx.update(target,{phase:'ready',action:'finishImport',person:-1,revision:s.revision+1,updatedAt:serverTimestamp()});
  });
  return true;
}
export async function draw(person, roundId) {
  const { ref: target } = requireOnline();
  // If Rules sees a competitor's newer revision before the SDK receives ABORTED,
  // it can return permission-denied. Re-read the same person, never choose a new one.
  for(let attempt=0;attempt<3;attempt++){
  try{return await runTransaction(db, async tx => {
    const snap = await tx.get(target);
    if (!snap.exists()) throw Error('抽選会がありません。');
    const s = snap.data(), draw = prepareDraw(s, person, roundId);
    if(s.phase!=='ready')throw Error('データ移行が完了するまで抽選できません。');
    if (!draw.existing) {
      tx.update(target, { results: { ...s.results, [person]: { ...draw.result, time: serverTimestamp() } },
        counts:s.counts.map((n,i)=>n+(i===draw.result.prize?1:0)),revision: s.revision + 1, updatedAt: serverTimestamp(), action: 'draw', person });
    }
    return draw;
  });}catch(e){if(e.code!=='permission-denied'||attempt===2)throw e;}
  }
}
export async function saveSettings(legacy, revision, reset = false) {
  const v = validateLegacy({ ...legacy, results: [], paid: [] }), { ref: target, uid } = requireOnline();
  const roundId = crypto.randomUUID();
  return runTransaction(db, async tx => {
    const snap = await tx.get(target);
    if (!snap.exists()) throw Error('抽選会がありません。');
    const s = snap.data();
    if (s.revision !== revision) throw Error('別の端末で更新されています。最新の内容を確認してやり直してください。');
    if (!reset && Object.keys(s.results).length) throw Error('抽選開始後は設定を変更できません。');
    if(!reset)for(let group=0;group<6;group++)tx.set(doc(db,'users',uid,'validation',roundId,'groups',String(group)),{updatedAt:serverTimestamp()});
    tx.update(target, { people: v.people.map(p=>({name:p.name.trim(),base:p.base})), prizes:v.prizes.map(p=>({label:p.label.trim(),slots:p.slots,bonus:p.bonus})),
      mode: v.mode, results: {}, paid: {}, counts:[0,0,0],revision:s.revision+1, roundId,
      updatedAt:serverTimestamp(), action:reset?'reset':'settings', person:-1 });
  });
}
export async function setPaid(person, value, roundId) {
  const { ref: target } = requireOnline();
  return runTransaction(db, async tx => {
    const snap = await tx.get(target);
    if (!snap.exists()) throw Error('抽選会がありません。');
    const s = snap.data();
    if (s.roundId !== roundId || !s.results[String(person)]) throw Error('抽選会が変更されました。');
    if ((s.paid[String(person)] ?? false) === value) return;
    tx.update(target, { paid: { ...s.paid, [person]: value }, revision:s.revision+1,
      updatedAt:serverTimestamp(), action:'paid', person });
  });
}
export function messageFor(error) {
  const messages = {
    'auth/invalid-credential':'IDとパスワードを確認してください。',
    'auth/wrong-password':'IDとパスワードを確認してください。',
    'auth/user-not-found':'IDとパスワードを確認してください。',
    'auth/not-authorized':'IDとパスワードを確認してください。',
    'auth/invalid-email':'IDとパスワードを確認してください。',
    'auth/too-many-requests':'試行回数が多すぎます。少し待って再試行してください。',
    'auth/network-request-failed':'接続できません。ネット接続を確認してください。',
    'permission-denied':'データへのアクセスが拒否されました。再ログインしてお試しください。',
    'unavailable':'接続できません。抽選履歴を確認してから再試行してください。'
  };
  return messages[error.code] || (error.code ? '処理を完了できませんでした。接続とログイン状態を確認してください。' : error.message);
}
