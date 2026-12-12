import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import { doc, setDoc, updateDoc, getDoc, getDocs, collection, deleteDoc, serverTimestamp, Timestamp, runTransaction, writeBatch } from 'firebase/firestore';
import { prepareDraw } from '../src/model.js';
import { setLogLevel } from 'firebase/firestore';
setLogLevel('silent');
let env;
before(async()=>{env=await initializeTestEnvironment({projectId:'demo-otoshidama',firestore:{host:'127.0.0.1',port:8080,rules:await readFile('firestore.rules','utf8')}});});
after(async()=>{await env?.cleanup();});
const operatorContext=uid=>env.authenticatedContext(uid,{lotteryOperator:true});
const reference=(uid,as=uid)=>doc((as?operatorContext(as):env.unauthenticatedContext()).firestore(),'users',uid,'state','current');
function state(uid,n=2){return {schemaVersion:1,ownerId:uid,createdAt:serverTimestamp(),updatedAt:serverTimestamp(),revision:0,roundId:crypto.randomUUID(),people:Array.from({length:n},(_,i)=>({name:'参加者'+i,base:1000})),prizes:[{label:'小吉',bonus:0,slots:n},{label:'中吉',bonus:1000,slots:0},{label:'大吉',bonus:2000,slots:0}],mode:'remove',results:{},paid:{},action:'import',person:-1,counts:[0,0,0],phase:'migrating',importId:'a'.repeat(64),importCount:0};}
async function create(uid,s){const db=operatorContext(uid).firestore(),batch=writeBatch(db);batch.set(doc(db,'users',uid,'state','current'),s);for(let group=0;group<6;group++)batch.set(doc(db,'users',uid,'validation',s.roundId,'groups',String(group)),{updatedAt:serverTimestamp()});return batch.commit();}
async function seed(uid,n=2){const s=state(uid,n);await assertSucceeds(create(uid,s));await assertSucceeds(updateDoc(reference(uid),{phase:'ready',action:'finishImport',revision:1,updatedAt:serverTimestamp()}));return (await getDoc(reference(uid))).data();}
const stamp=(s,patch)=>({...patch,revision:s.revision+1,updatedAt:serverTimestamp()});
test('owner access; reject public, second user, lists and orphan paths',async()=>{
  await seed('access');
  await assertFails(getDoc(doc(env.authenticatedContext('access').firestore(),'users','access','state','current')));
  await assertFails(setDoc(doc(env.authenticatedContext('unprivileged').firestore(),'users','unprivileged','state','current'),state('unprivileged')));
  await assertFails(getDoc(reference('access',null)));await assertFails(getDoc(reference('access','stranger')));
  await assertFails(getDocs(collection(env.unauthenticatedContext().firestore(),'users')));
  await assertFails(getDocs(collection(env.authenticatedContext('access').firestore(),'users','access','state')));
  await assertFails(setDoc(reference('access','stranger'),state('stranger')));
  await assertFails(deleteDoc(reference('access')));
  await assertFails(setDoc(doc(env.authenticatedContext('access').firestore(),'users','access','roles','admin'),{admin:true}));
});
test('strict creation: missing fields, ownership, schema pollution, types and resource limits',async()=>{
  const bad=[s=>s.ownerId='another',s=>delete s.mode,s=>s.admin=true,s=>s.people[0].name='x'.repeat(100000),s=>s.prizes[2].bonus=-1,s=>s.people[0].base='1000',s=>s.people[0].name='',s=>s.prizes[0].extra='bad',s=>s.roundId='x'.repeat(200),s=>s.createdAt=Timestamp.fromMillis(0),s=>s.results={'0':{person:0,prize:0,bonus:0,time:'yesterday'}},s=>s.paid={'0':true}];
  for(const [i,change] of bad.entries()){const uid='bad'+i,s=state(uid);change(s);await assertFails(create(uid,s));}
});
test('update bypass, immutable fields, identity hijack, negative overflow, state corruption',async()=>{
  const s=await seed('update'),r=reference('update');
  for(const patch of [{ownerId:'another'},{createdAt:Timestamp.fromMillis(0)},{admin:true},{roundId:'hack'}, {revision:999}, {people:[{name:'x'.repeat(100000),base:0}]}, {mode:'evil'}, {results:{'0':{person:0,prize:2,bonus:2000,time:serverTimestamp()}},action:'draw',person:0}]){
    await assertFails(updateDoc(r,{...stamp(s,patch),...('revision' in patch?{revision:patch.revision}:{})}));
  }
});
test('draw transition, immutable winner, capacity, timestamp, payment and reset',async()=>{
  let s=await seed('flow'),r=reference('flow');
  const result={person:0,prize:0,bonus:0,time:serverTimestamp()};
  await assertSucceeds(updateDoc(r,stamp(s,{results:{'0':result},counts:[1,0,0],action:'draw',person:0})));
  s=(await getDoc(r)).data();
  await assertFails(updateDoc(r,stamp(s,{results:{'0':{...result,prize:1,bonus:1000}},action:'draw',person:0})));
  await assertFails(updateDoc(r,stamp(s,{results:{...s.results,'1':{person:1,prize:0,bonus:0,time:Timestamp.fromMillis(0)}},action:'draw',person:1})));
  await assertFails(updateDoc(r,stamp(s,{people:[{name:'changed',base:0}],action:'settings',person:-1,roundId:crypto.randomUUID(),results:{},paid:{}})));
  await assertFails(updateDoc(r,stamp(s,{paid:{'1':true},action:'paid',person:1})));
  await assertSucceeds(updateDoc(r,stamp(s,{paid:{'0':true},action:'paid',person:0})));
  s=(await getDoc(r)).data();
  await assertSucceeds(updateDoc(r,stamp(s,{paid:{'0':false},action:'paid',person:0})));
  s=(await getDoc(r)).data();
  await assertSucceeds(updateDoc(r,stamp(s,{roundId:crypto.randomUUID(),results:{},paid:{},counts:[0,0,0],action:'reset',person:-1})));
});
test('30 people maximum valid migration retains 30 winners and payments',async()=>{
  const uid='maximum',s=state(uid,30);s.importCount=30;
  await assertSucceeds(create(uid,s));
  for(let i=0;i<30;i++){
    const old=(await getDoc(reference(uid))).data();
    await assertSucceeds(updateDoc(reference(uid),stamp(old,{action:'importResult',person:i,results:{...old.results,[i]:{person:i,prize:0,bonus:0,time:Timestamp.fromMillis(Date.now()-10000)}},paid:{...old.paid,[i]:true},counts:[i+1,0,0]})));
  }
  const imported=(await getDoc(reference(uid))).data();
  await assertSucceeds(updateDoc(reference(uid),stamp(imported,{phase:'ready',action:'finishImport',person:-1})));
  const read=(await getDoc(reference(uid))).data();assert.equal(Object.keys(read.results).length,30);
});
test('two independent clients competing for same person commit exactly once',async()=>{
  const s=await seed('race'),db1=operatorContext('race').firestore(),db2=operatorContext('race').firestore();
  async function draw(db,person){for(let attempt=0;attempt<3;attempt++){try{return await runTransaction(db,async tx=>{const ref=doc(db,'users','race','state','current');const snap=await tx.get(ref),v=snap.data();const d=prepareDraw(v,person,s.roundId,()=>0);if(!d.existing)tx.update(ref,stamp(v,{results:{...v.results,[person]:{...d.result,time:serverTimestamp()}},counts:v.counts.map((n,i)=>n+(i===d.result.prize?1:0)),action:'draw',person}));return d;});}catch(e){if(e.code!=='permission-denied'||attempt===2)throw e;}}}
  const draws=await Promise.all([draw(db1,0),draw(db2,0)]);assert.equal(draws.filter(d=>!d.existing).length,1);
  const final=(await getDoc(reference('race'))).data();assert.equal(final.revision,2);assert.equal(Object.keys(final.results).length,1);
  await Promise.all([draw(db1,1),draw(db2,1)]);
  assert.equal((await getDoc(reference('race'))).data().revision,3);
});
test('migration phase blocks normal draw, premature finish and record replay',async()=>{
  const uid='partial',s=state(uid);s.importCount=2;await create(uid,s);const r=reference(uid);
  await assertFails(updateDoc(r,stamp(s,{phase:'ready',action:'finishImport',person:-1})));
  const one={results:{'0':{person:0,prize:0,bonus:0,time:serverTimestamp()}},counts:[1,0,0],person:0};
  await assertFails(updateDoc(r,stamp(s,{...one,action:'draw'})));
  await assertSucceeds(updateDoc(r,stamp(s,{...one,action:'importResult'})));
  const next=(await getDoc(r)).data();
  await assertFails(updateDoc(r,stamp(next,{...one,action:'importResult'})));
  await assertFails(updateDoc(r,stamp(next,{importId:'b'.repeat(64),action:'importResult'})));
});
test('settings receipt must accompany same atomic update; 30-person settings are accepted',async()=>{
  const uid='settings',s=await seed(uid),r=reference(uid),roundId=crypto.randomUUID();
  const patch=stamp(s,{people:state(uid,30).people,prizes:state(uid,30).prizes,roundId,action:'settings',person:-1});
  await assertFails(updateDoc(r,patch));
  const db=operatorContext(uid).firestore(),batch=writeBatch(db);batch.update(doc(db,'users',uid,'state','current'),patch);
  for(let i=0;i<6;i++)batch.set(doc(db,'users',uid,'validation',roundId,'groups',String(i)),{updatedAt:serverTimestamp()});
  await assertSucceeds(batch.commit());
  await assertFails(setDoc(doc(db,'users',uid,'validation','forged-validation-identifier','groups','0'),{updatedAt:serverTimestamp()}));
});
test('counter manipulation, winner deletion, capacity bypass and payment pollution are rejected',async()=>{
  const uid='counter',s=await seed(uid),r=reference(uid);
  await assertFails(updateDoc(r,stamp(s,{results:{'0':{person:0,prize:0,bonus:0,time:serverTimestamp()}},counts:[2,0,0],action:'draw',person:0})));
  await assertFails(updateDoc(r,stamp(s,{results:{'0':{person:0,prize:1,bonus:1000,time:serverTimestamp()}},counts:[0,1,0],action:'draw',person:0})));
  await assertSucceeds(updateDoc(r,stamp(s,{results:{'0':{person:0,prize:0,bonus:0,time:serverTimestamp()}},counts:[1,0,0],action:'draw',person:0})));
  const next=(await getDoc(r)).data();
  for(const patch of [{results:{},counts:[0,0,0],action:'draw',person:0},{paid:{'0':'yes'},action:'paid',person:0},{paid:{'0':true,'1':true},action:'paid',person:0},{results:{'0':{...next.results['0'],extra:'bad'}},action:'draw',person:0}])await assertFails(updateDoc(r,stamp(next,patch)));
});
