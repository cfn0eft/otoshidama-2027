import { chromium } from '@playwright/test';
import { readFile,mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const base='https://cfn0eft.github.io/otoshidama-2027/';
for(const name of ['index.html','app.js','p5.min.js']){
  const response=await fetch(base+name+'?verify='+Date.now());
  if(!response.ok)throw Error(`${name}: HTTP ${response.status}`);
  const remote=Buffer.from(await response.arrayBuffer()),local=await readFile(name);
  const hash=b=>createHash('sha256').update(b).digest('hex');
  if(hash(remote)!==hash(local))throw Error(`${name}: deployed file differs`);
  console.log(`${name}: deployed SHA-256 matches local build`);
}
const browser=await chromium.launch({channel:process.platform==='win32'?'chrome':undefined});
try{
  const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base,{waitUntil:'networkidle'});
  await page.locator('#login-submit').waitFor();
  await page.locator('#login-email').fill(`nonexistent-${crypto.randomUUID()}@example.test`);
  await page.locator('#login-password').fill(crypto.randomUUID());
  await page.locator('#login-submit').click();
  await page.waitForFunction(()=>document.querySelector('#login-error').textContent.includes('メールアドレスまたはパスワード'));
  if(errors.length)throw Error('Browser JavaScript errors: '+errors.join('; '));
  await page.locator('#login-email').fill('');await page.locator('#login-password').fill('');
  await mkdir('test-results',{recursive:true});await page.screenshot({path:'test-results/production-login.png',fullPage:true});
  console.log('Production Pages: login rendered, Firebase Auth rejected invalid credentials correctly, no JavaScript errors');
}finally{await browser.close();}
