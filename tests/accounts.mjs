import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { accountAddress,loginSecret } from '../src/login.js';
if(!['127.0.0.1:9099','localhost:9099'].includes(process.env.FIREBASE_AUTH_EMULATOR_HOST))throw Error('Account fixtures may only run against the local Auth emulator.');
const app=initializeApp({projectId:'demo-otoshidama'},'test-accounts');
export async function fixtureAccount(operator=true){
  const id='qa-'+crypto.randomUUID(),password=String(1000+Math.floor(Math.random()*9000));
  const user=await getAuth(app).createUser({email:accountAddress(id),password:await loginSecret(password)});
  if(operator)await getAuth(app).setCustomUserClaims(user.uid,{lotteryOperator:true});
  return {id,password,email:accountAddress(id),uid:user.uid};
}
