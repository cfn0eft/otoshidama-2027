import test from 'node:test';
import assert from 'node:assert/strict';
import { accountAddress,loginSecret } from '../src/login.js';
import { readFile } from 'node:fs/promises';
test('ID translation accepts input without embedding a valid account',()=>{
  assert.equal(accountAddress('fixture-user'),'fixture-user@id.otoshidama.invalid');
  for(const value of ['','a@b.test','a/b','a'.repeat(65)])assert.throws(()=>accountAddress(value));
});
test('input conversion supports four characters without a fixed verifier',async()=>{
  const value=crypto.randomUUID().slice(0,4);
  const secret=await loginSecret(value);assert.match(secret,/^[0-9a-f]{64}$/);
  assert.equal(secret,await loginSecret(value));assert.notEqual(secret,await loginSecret(value+'x'));
});
test('public login page contains no credentials or account creation controls',async()=>{
  const html=await readFile('index.html','utf8');
  assert.ok(html.includes('id="login-id"'));assert.ok(!html.includes('id="register-submit"'));
  assert.ok(!html.includes('id="password-reset"'));assert.ok(!html.includes('id="login-email"'));
  assert.ok(!/id="login-(?:id|password)"[^>]*\bvalue=/.test(html));
  const source=await readFile('src/cloud.js','utf8');assert.ok(!source.includes('createUserWithEmailAndPassword'));assert.ok(!source.includes('sendPasswordResetEmail'));
});
