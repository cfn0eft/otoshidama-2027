import { test, expect } from '@playwright/test';
import { initializeApp,deleteApp } from 'firebase/app';
import { getAuth,connectAuthEmulator,signInWithEmailAndPassword } from 'firebase/auth';
import { getFirestore,connectFirestoreEmulator,doc,writeBatch,updateDoc,serverTimestamp,Timestamp } from 'firebase/firestore';
import { createHash } from 'node:crypto';
import { fixtureAccount } from './accounts.mjs';
import { loginSecret } from '../src/login.js';
const legacy=()=>({version:1,people:[{name:'テスト太郎',base:3000},{name:'テスト花子',base:2000},{name:'テスト次郎',base:1000}],prizes:[{label:'小吉',slots:1,bonus:0},{label:'中吉',slots:1,bonus:1000},{label:'大吉',slots:1,bonus:2000}],mode:'remove',results:[],paid:[],current:0});
async function open(page,v){
  if(v!==undefined)await page.addInitScript(({v})=>localStorage.setItem('otoshidama-2027-state-v3',JSON.stringify(v)),{v});
  await page.goto('/?emulator=1');await expect(page.locator('#login')).toBeVisible();
}
async function auth(page,c){
  await page.locator('#login-id').fill(c.id);await page.locator('#login-password').fill(c.password);
  await page.locator('#login-submit').click();
}
async function ready(page){await expect(page.locator('#spin')).toBeVisible();await expect(page.locator('#spin-button')).toBeEnabled();}
async function first(page,v=legacy()){
  const c=await fixtureAccount();await open(page,v);await auth(page,c);
  await expect(page.locator('#initialize-cloud')).toBeEnabled();await page.locator('#initialize-cloud').click();await ready(page);return c;
}
async function payout(page){await page.locator('#admin-button').click();await page.locator('#pin-input').fill('2027');await page.locator('#unlock').click();await expect(page.locator('#payout')).toBeVisible();}
test('localStorage migration preserves exact history/payment and original data; backup and login isolation',async({page})=>{
  const v=legacy();v.results=[{person:1,prize:2,bonus:2000,time:Date.now()-60000}];v.paid=[1];
  const c=await first(page,v);
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('otoshidama-2027-state-v3')))).toEqual(v);
  await page.locator('#open-history').click();await expect(page.locator('#history-list')).toContainText('テスト花子');await expect(page.locator('#history-list')).toContainText('大吉');
  await page.locator('#history-back').click();await payout(page);
  await expect(page.locator('.ticket.paid')).toHaveCount(1);await expect(page.locator('#payout-total')).toHaveText('4,000円');
  await page.locator('#admin-button').click();await expect(page.locator('#account-tools')).toBeVisible();
  const download=page.waitForEvent('download');await page.locator('#export-cloud').click();expect((await download).suggestedFilename()).toBe('otoshidama-cloud-backup.json');
  await page.locator('#sign-out').click();await expect(page.locator('#login')).toBeVisible();await expect(page.locator('#tickets')).toBeEmpty();
  await auth(page,c);await ready(page);await expect(page.locator('#draw-count')).toContainText('1 / 3');
});
test('two separate devices racing for same person have one result; payment sync, reload, offline block',async({page,browser})=>{
  const c=await first(page);
  const context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'}),other=await context.newPage();
  await open(other);await auth(other,c);await ready(other);
  await Promise.all([page.locator('#spin-button').click(),other.locator('#spin-button').click()]);
  await expect(page.locator('#result')).toBeVisible();
  await other.reload();await ready(other);await expect(other.locator('#draw-count')).toHaveText('1 / 3人 抽選済み');
  await page.locator('#next-button').click();await expect(page.locator('#draw-count')).toHaveText('1 / 3人 抽選済み');
  await payout(page);await page.locator('.ticket button').click();await expect(page.locator('.ticket.paid')).toHaveCount(1);
  await payout(other);await expect(other.locator('.ticket.paid')).toHaveCount(1);
  await other.locator('#payout-back').click();await context.setOffline(true);
  await expect(other.locator('#spin-button')).toBeDisabled();await expect(other.locator('#sync-status')).toContainText('オフライン');
  await expect(other.locator('#app-notice')).toBeVisible();
  await context.setOffline(false);await ready(other);await expect(other.locator('#draw-count')).toHaveText('1 / 3人 抽選済み');
  page.once('dialog',d=>d.accept());await page.locator('#reset-demo').click();await ready(page);
  await expect(other.locator('#draw-count')).toHaveText('0 / 3人 抽選済み');
  await context.close();
});
test('different participants drawn concurrently consume distinct remaining slots',async({page,browser})=>{
  const c=await first(page),context=await browser.newContext({reducedMotion:'reduce'}),other=await context.newPage();
  await open(other);await auth(other,c);await ready(other);await other.locator('#player-select').selectOption('1');
  await Promise.all([page.locator('#spin-button').click(),other.locator('#spin-button').click()]);
  await expect(page.locator('#result')).toBeVisible();await expect(other.locator('#result')).toBeVisible();
  expect(await page.locator('#result-label').textContent()).not.toBe(await other.locator('#result-label').textContent());
  await page.locator('#next-button').click();await expect(page.locator('#draw-count')).toHaveText('2 / 3人 抽選済み');
  await context.close();
});
test('setup, fullwidth input, keep mode and stale settings conflict',async({page,browser})=>{
  const c=await first(page),context=await browser.newContext({reducedMotion:'reduce'}),other=await context.newPage();
  await open(other);await auth(other,c);await ready(other);
  for(const p of [page,other]){await p.locator('#admin-button').click();await p.locator('#pin-input').fill('2027');await p.locator('#unlock').click();await expect(p.locator('#setup')).toBeVisible();}
  await page.locator('#people-fields input').nth(1).fill('５,０００');
  await page.locator('#setup-next').click();await page.locator('#mode').selectOption('keep');
  await page.locator('#setup-next').click();await expect(page.locator('#base-total')).toHaveText('8,000円');
  await page.locator('#setup-next').click();await ready(page);
  await other.locator('#setup-next').click();await other.locator('#setup-next').click();await other.locator('#setup-next').click();
  await expect(other.locator('#setup-error')).toContainText('別の端末で更新');
  await page.reload();await ready(page);await page.locator('#spin-button').click();await expect(page.locator('#result')).toBeVisible();
  await context.close();
});
test('corrupt local data stops migration; existing cloud wins over old local data',async({page,browser})=>{
  const c=await first(page);const context=await browser.newContext({reducedMotion:'reduce'}),other=await context.newPage();
  const invalid=legacy();invalid.results=[{person:0,prize:0,bonus:999,time:0}];
  await open(other,invalid);await auth(other,c);await ready(other);await expect(other.locator('#draw-count')).toHaveText('0 / 3人 抽選済み');
  await other.locator('#admin-button').click();await other.locator('#sign-out').click();await auth(other,await fixtureAccount());await expect(other.locator('#initialize-cloud')).toBeEnabled();await other.locator('#initialize-cloud').click();
  await expect(other.locator('#sync-status')).toContainText('抽選履歴が不正');await expect(other.locator('#migration')).toBeVisible();
  await context.close();
});
test('mobile UI has no horizontal overflow and retains roulette rendering',async({page})=>{
  await first(page);await expect(page.locator('#wheel canvas')).toHaveCount(1);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.screenshot({path:'test-results/mobile-roulette.png',fullPage:true});
});
test('first-time setup keeps creation and backup import separate across screen widths',async({page})=>{
  const c=await fixtureAccount();await open(page);await auth(page,c);
  await expect(page.locator('#initialize-cloud')).toBeEnabled();
  await expect(page.locator('#migration-title')).toHaveText('抽選会をはじめる');
  await expect(page.locator('#admin-button')).toBeVisible();await expect(page.locator('#account-tools')).toBeHidden();
  await page.locator('#admin-button').click();await expect(page.locator('#account-tools')).toBeVisible();
  await expect(page.locator('#export-cloud')).toBeDisabled();await expect(page.locator('#pin-controls')).toBeHidden();
  await page.locator('#back').click();await expect(page.locator('#migration')).toBeVisible();
  for(const width of [320,390,560,1024]){
    await page.setViewportSize({width,height:844});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    const action=await page.locator('#initialize-cloud').boundingBox(),backup=await page.locator('.backup-import summary').boundingBox();
    expect(backup.y).toBeGreaterThan(action.y+action.height);
  }
  await page.setViewportSize({width:1024,height:844});await page.screenshot({path:'test-results/setup-desktop.png',fullPage:true});
  await page.setViewportSize({width:390,height:844});await page.screenshot({path:'test-results/setup-mobile.png',fullPage:true});
  await page.locator('.backup-import summary').click();await expect(page.locator('#import-file')).toBeVisible();
  const box=await page.locator('#import-file').boundingBox();expect(box.x).toBeGreaterThanOrEqual(0);expect(box.x+box.width).toBeLessThanOrEqual(390);
  await page.screenshot({path:'test-results/setup-mobile-import.png',fullPage:true});
  await page.locator('#initialize-cloud').click();await ready(page);
});
test('interrupted migration resumes exact records and payments from original data',async({page})=>{
  const v=legacy();v.results=[{person:0,prize:0,bonus:0,time:Date.now()-90000},{person:1,prize:1,bonus:1000,time:Date.now()-60000}];v.paid=[0];
  const c=await fixtureAccount();await open(page,v);await auth(page,c);await expect(page.locator('#initialize-cloud')).toBeEnabled();
  const app=initializeApp({projectId:'demo-otoshidama',apiKey:'demo-key',appId:'test'},crypto.randomUUID());
  try{
    const authClient=getAuth(app);connectAuthEmulator(authClient,'http://127.0.0.1:9099',{disableWarnings:true});
    const user=(await signInWithEmailAndPassword(authClient,c.email,await loginSecret(c.password))).user;
    const db=getFirestore(app);connectFirestoreEmulator(db,'127.0.0.1',8080);
    const canonical={people:v.people,prizes:v.prizes.map(p=>({label:p.label,bonus:p.bonus,slots:p.slots})),mode:v.mode,results:v.results,paid:v.paid};
    const s={schemaVersion:1,ownerId:user.uid,revision:0,roundId:crypto.randomUUID(),createdAt:serverTimestamp(),updatedAt:serverTimestamp(),people:v.people,prizes:canonical.prizes,mode:v.mode,results:{},paid:{},counts:[0,0,0],action:'import',person:-1,phase:'migrating',importId:createHash('sha256').update(JSON.stringify(canonical)).digest('hex'),importCount:2};
    const ref=doc(db,'users',user.uid,'state','current'),batch=writeBatch(db);batch.set(ref,s);
    for(let i=0;i<6;i++)batch.set(doc(db,'users',user.uid,'validation',s.roundId,'groups',String(i)),{updatedAt:serverTimestamp()});
    await batch.commit();await updateDoc(ref,{results:{'0':{...v.results[0],time:Timestamp.fromMillis(v.results[0].time)}},paid:{'0':true},counts:[1,0,0],revision:1,action:'importResult',person:0,updatedAt:serverTimestamp()});
    await expect(page.locator('#migration-copy')).toContainText('移行が未完了');
    await page.locator('#initialize-cloud').click();await ready(page);await expect(page.locator('#draw-count')).toHaveText('2 / 3人 抽選済み');
    await payout(page);await expect(page.locator('.ticket')).toHaveCount(2);await expect(page.locator('.ticket.paid')).toHaveCount(1);
  }finally{await deleteApp(app);}
});
test('reload during animation retains server-committed winner',async({page})=>{
  await first(page);await page.emulateMedia({reducedMotion:'no-preference'});await page.reload();await ready(page);
  await page.locator('#spin-button').click();await expect(page.locator('#spin-button')).toHaveText('福を呼び込んでいます…');
  await page.reload();await ready(page);await expect(page.locator('#draw-count')).toHaveText('1 / 3人 抽選済み');
  await page.locator('#open-history').click();await expect(page.locator('.history-entry')).toHaveCount(1);await expect(page.locator('#history-list')).toContainText('テスト太郎');
});
test('login is ID only, no signup/reset controls, incorrect secret rejected',async({page})=>{
  const c=await fixtureAccount();await open(page);
  await expect(page.locator('#login-email,#register-submit,#password-reset')).toHaveCount(0);
  await expect(page.locator('#login-id')).toHaveValue('');await expect(page.locator('#login-password')).toHaveValue('');
  await auth(page,{...c,password:'wrong-secret'});await expect(page.locator('#login-error')).toContainText('IDとパスワード');
  await expect(page.locator('#login-password')).toHaveValue('');
  await auth(page,c);await expect(page.locator('#migration')).toBeVisible();await expect(page.locator('#initialize-cloud')).toBeEnabled();
});
test('an authenticated account without a server-granted operator claim cannot enter',async({page})=>{
  const c=await fixtureAccount(false);await open(page);await auth(page,c);
  await expect(page.locator('#login-error')).toContainText('IDとパスワード');await expect(page.locator('#login')).toBeVisible();
  await expect(page.locator('#account-tools')).toBeHidden();
});
test('sync and account actions are available only inside management',async({page})=>{
  await first(page);
  await expect(page.locator('#account-tools')).toBeHidden();await expect(page.locator('#sync-status')).toBeHidden();
  await expect(page.locator('#app-notice')).toBeHidden();
  await page.screenshot({path:'test-results/roulette-clean-header.png',fullPage:true});
  await page.locator('#admin-button').click();
  await expect(page.locator('#pin #account-tools')).toBeVisible();await expect(page.locator('#pin #sync-status')).toBeVisible();
  const download=page.waitForEvent('download');await page.locator('#export-local').click();expect((await download).suggestedFilename()).toBe('otoshidama-local-backup.json');
  for(const width of [320,390,1024]){
    await page.setViewportSize({width,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  }
  await page.setViewportSize({width:390,height:844});await page.screenshot({path:'test-results/management-actions.png',fullPage:true});
  await Promise.all([page.waitForEvent('load'),page.locator('#reload-cloud').click()]);
  await ready(page);await expect(page.locator('#account-tools')).toBeHidden();
  await page.locator('#admin-button').click();await page.locator('#back').click();await ready(page);
});
test('shuffled wheel keeps weighted counts and its pointer matches the saved result',async({page})=>{
  const v=legacy();v.prizes[0].slots=7;v.prizes[1].slots=2;v.prizes[2].slots=1;
  await first(page,v);
  const colors=['240,223,176','156,34,48','216,164,76'];
  await expect.poll(()=>page.locator('#wheel canvas').evaluate((canvas,colors)=>{
    const ctx=canvas.getContext('2d'),counts=[0,0,0],r=canvas.width*.44*.4;
    for(let i=0;i<10;i++){
      const a=(i+.5)*2*Math.PI/10,pixel=ctx.getImageData(canvas.width/2+Math.cos(a)*r,canvas.height/2+Math.sin(a)*r,1,1).data;
      const kind=colors.indexOf(Array.from(pixel).slice(0,3).join(','));if(kind>=0)counts[kind]++;
    }
    return counts;
  },colors)).toEqual([7,2,1]);
  await page.screenshot({path:'test-results/shuffled-wheel.png',fullPage:true});
  await page.locator('#spin-button').click();await expect(page.locator('#result')).toBeVisible();
  const label=await page.locator('#result-label').textContent();
  const pointer=await page.locator('#wheel canvas').evaluate(canvas=>Array.from(canvas.getContext('2d').getImageData(canvas.width/2,canvas.height/2-canvas.width*.44*.4,1,1).data).slice(0,3).join(','));
  expect(pointer).toBe(colors[v.prizes.findIndex(p=>p.label===label)]);
  await payout(page);await expect(page.locator('.ticket-top span')).toHaveText(label);
});
