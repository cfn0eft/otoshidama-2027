import { initializeApp,deleteApp } from 'firebase/app';
import { getAuth,signInWithEmailAndPassword,getIdTokenResult,signOut,createUserWithEmailAndPassword,deleteUser } from 'firebase/auth';
import { accountAddress,loginSecret } from '../src/login.js';
if(process.env.FIREBASE_AUTH_EMULATOR_HOST)throw Error('Production policy check cannot use the emulator.');
if(!process.env.LOTTERY_LOGIN_ID||!process.env.LOTTERY_LOGIN_PASSWORD)throw Error('Provide account inputs through the local process environment.');
const app=initializeApp({apiKey:'AIzaSyCeBE8LfQL7Q9E1mHxuXTPNDhRO8RUZ7BM',projectId:'otoshidama-2027-991b2'});
try{
  const auth=getAuth(app);
  const {user}=await signInWithEmailAndPassword(auth,accountAddress(process.env.LOTTERY_LOGIN_ID),await loginSecret(process.env.LOTTERY_LOGIN_PASSWORD));
  if((await getIdTokenResult(user)).claims.lotteryOperator!==true)throw Error('Server-granted permission is missing.');
  console.log('Configured account authenticates with the required server-granted permission.');
  await signOut(auth);
  let rejected=false;
  try{
    const probe=await createUserWithEmailAndPassword(auth,accountAddress('probe-'+crypto.randomUUID()),crypto.randomUUID());
    await deleteUser(probe.user);
  }catch(e){if(e.code==='auth/admin-restricted-operation')rejected=true;else throw Error('Unexpected registration test response: '+e.code);}
  if(!rejected)throw Error('Public account creation is not disabled.');
  console.log('Direct Firebase signup API correctly rejects new accounts.');
}catch(e){console.error('Auth policy check failed:',e.code||e.message);process.exitCode=1;}
finally{await deleteApp(app);}
