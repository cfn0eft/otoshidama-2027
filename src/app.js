import * as cloud from './cloud.js';
import { STORAGE_KEY, validateLegacy } from './model.js';
'use strict';
const names=['はると','あおい','ゆう','りん','そうた','めい'];
let people=names.map((name,i)=>({name,base:[3000,3000,2000,2000,1000,1000][i]}));
let prizes=[{label:'小吉',slots:3,bonus:0},{label:'中吉',slots:2,bonus:1000},{label:'大吉',slots:1,bonus:2000}];
let results=[],paid=new Set(),current=0,view='spin',tab='people',mode='remove',spinning=false,angle=0,spinStart=0,fromAngle=0,toAngle=0,selected=0,wheelItems=[],particles=[],celebration=0,pinDestination='setup',lastView='spin';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=id=>document.getElementById(id);
const yen=n=>n.toLocaleString('ja-JP')+'円';

let storageBlocked=true, cloudState=null, serverReady=false, operationBusy=false, deferredState=null, setupRevision=null, signedIn=false;
function legacyState(){return {version:1,people,prizes,mode,results,paid:[...paid],current};}
function connectionStatus(message,notify=false){$('sync-status').textContent=message;$('app-notice').textContent=notify?message:'';$('app-notice').hidden=!notify;}
function applyCloud(s){
  cloudState=s;
  if(!s)return;
  if(operationBusy||spinning){deferredState=s;return;}
  if(s.phase!=='ready'){
    $('migration-title').textContent='引き継ぎを再開';
    show('migration');$('initialize-cloud').disabled=false;$('initialize-cloud').textContent='同じデータから移行を再開';
    $('migration-copy').textContent=`移行が未完了です（${Object.keys(s.results).length} / ${s.importCount}件）。移行を始めた端末または同じJSONから再開してください。`;
    return;
  }
  if(view==='setup'){
    if(setupRevision!==null&&setupRevision!==s.revision)connectionStatus('別の端末で更新されました。管理メニューの「最新を読み直す」で確認してください。',true);
    return;
  }
  const v=cloud.toLegacy(s,current);people=v.people;prizes=v.prizes;mode=v.mode;results=v.results;paid=new Set(v.paid);
  if(['login','migration'].includes(view))show('spin');
  else if(view==='result'){
    const r=results.find(r=>r.person===current);if(!r)show('spin');
    else { $('next-label').textContent=pending().length?'残り '+pending().length+'人':'全員の抽選が終わりました'; }
  }else if(view!=='pin')show(view);
}
function refreshConnection(){
  storageBlocked=!cloudState||cloudState.phase!=='ready'||!serverReady||!navigator.onLine;
  if(view==='spin')$('spin-button').disabled=storageBlocked||operationBusy||spinning||!remaining().length||typeof p5==='undefined';
  $('admin-button').disabled=operationBusy||spinning||!signedIn;
  $('admin-button').hidden=!signedIn;
  $('pin-controls').hidden=!cloudState||cloudState.phase!=='ready';
  $('management-help').hidden=!!cloudState&&cloudState.phase==='ready';
  $('export-cloud').disabled=!cloudState||cloudState.phase!=='ready';
  $('sign-out').disabled=operationBusy||spinning;
  $('reload-cloud').disabled=operationBusy||spinning;
  if(!navigator.onLine)connectionStatus('オフライン · 抽選・設定・配布の更新は接続後に再試行してください。',true);
}
async function operation(task){
  if(operationBusy||spinning||storageBlocked)throw Error('同期完了とネット接続を確認してください。');
  operationBusy=true;refreshConnection();
  try{return await task();}finally{
    operationBusy=false;
    if(deferredState&&!spinning){const s=deferredState;deferredState=null;applyCloud(s);}
    refreshConnection();
  }
}
function fail(e){connectionStatus(cloud.messageFor(e),true);}
function remaining(){return prizes.flatMap((prize,index)=>Array(Math.max(0,prize.slots-(mode==='remove'?results.filter(r=>r.prize===index).length:0))).fill(index));}
let historyBack='spin';
const drawn=i=>results.some(r=>r.person===i);
const pending=()=>people.map((_,i)=>i).filter(i=>!drawn(i));
function updatePicker(){const select=$('player-select');const available=pending();if(!available.includes(current))current=available[0]??0;select.replaceChildren();for(const [i,person] of people.entries()){const option=document.createElement('option');option.value=String(i);option.textContent=(i+1)+'. '+(person.name||'未入力')+(drawn(i)?'（抽選済み）':'');option.disabled=drawn(i);select.append(option);}select.value=available.length?String(current):'';select.disabled=spinning||!available.length;$('draw-count').textContent=results.length+' / '+people.length+'人 抽選済み';}
function renderHistory(){const list=$('history-list');list.replaceChildren();$('history-summary').textContent=results.length+' / '+people.length+'人 抽選済み';if(!results.length){list.textContent='まだ抽選履歴はありません。';return;}results.forEach((r,i)=>{const item=document.createElement('article');item.className='history-entry';const title=document.createElement('strong');title.textContent=(i+1)+'回目 · '+people[r.person].name+'さん';const detail=document.createElement('div');detail.textContent=prizes[r.prize].label+' ／ 追加 '+yen(r.bonus)+' ／ 合計 '+yen(people[r.person].base+r.bonus);const time=document.createElement('small');time.textContent=new Date(r.time).toLocaleString('ja-JP');item.append(title,detail,time);list.append(item);});}
function openHistory(){if(spinning)return;historyBack=view;show('history');}
function show(name){if(name==='spin'&&!pending().length)name='finish';if(name==='setup'&&view!=='setup')setupRevision=cloudState?.revision;view=name;document.querySelectorAll('.screen').forEach(el=>el.hidden=el.id!==name);document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===name)));if(name==='spin'){updatePicker();wheelItems=remaining();$('player-name').textContent=(people[current]?.name||'参加者')+'さんの番';$('player-index').textContent=String(results.length+1).padStart(2,'0')+' / '+String(people.length).padStart(2,'0');$('spin-button').disabled=storageBlocked||operationBusy||spinning||!wheelItems.length||typeof p5==='undefined';}if(name==='history')renderHistory();if(name==='payout')renderPayout();if(name==='finish')$('finish-copy').textContent=results.length+'人の抽選が終わりました';if(name==='setup')renderSettings();window.scrollTo(0,0);}
function celebrate(){particles=[];celebration=performance.now();if(reduced)return;for(let i=0;i<130;i++)particles.push({x:Math.random()*430,y:-Math.random()*600,vx:(Math.random()-.5)*2,vy:2+Math.random()*3,rot:Math.random()*6,size:3+Math.random()*5,color:['#f7d98e','#fff0c6','#ce4850'][i%3]});}
function displayResult(prizeIndex){$('winner-name').textContent=people[current].name+'さんの抽選結果';$('result-label').textContent=prizes[prizeIndex].label;$('result-copy').textContent=['小さな幸せが、たくさん届く一年に。','うれしいことが、重なる一年に。','大きな福を、おめでとう。'][prizeIndex];$('next-label').textContent=pending().length?'残り '+pending().length+'人':'全員の抽選が終わりました';$('next-button').textContent=pending().length?'次の参加者を選ぶ':'抽選を終える';show('result');celebrate();}
function randomIndex(length){const bytes=new Uint32Array(1);const max=Math.floor(4294967296/length)*length;do{crypto.getRandomValues(bytes);}while(bytes[0]>=max);return bytes[0]%length;}
async function startSpin(){
  if(storageBlocked||operationBusy||spinning||drawn(current)||!wheelItems.length)return;
  const person=current, roundId=cloudState.roundId;
  try{
    await operation(async()=>{
      connectionStatus('抽選結果を確定しています…');
      const d=await cloud.draw(person,roundId);
      // Freeze the exact transaction snapshot for the animation, even if another device draws next.
      const v=cloud.toLegacy(d.state,person);people=v.people;prizes=v.prizes;mode=v.mode;results=v.results;paid=new Set(v.paid);current=person;
      if(!d.existing)results.push({...d.result,time:Date.now()});
      if(d.existing){displayResult(d.result.prize);connectionStatus('抽選済みです。確定済みの結果を表示しました。');return;}
      wheelItems=d.slots;selected=d.selected;fromAngle=angle;
      const target=-Math.PI/2-(selected+.5)*Math.PI*2/wheelItems.length;
      toAngle=angle+Math.PI*2*7+((target-angle)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);
      spinStart=performance.now();spinning=true;
      $('player-select').disabled=true;$('open-history').disabled=true;
      $('spin-button').disabled=true;$('spin-button').textContent='福を呼び込んでいます…';
      $('spin-status').textContent='どこに止まるかな？';connectionStatus('抽選結果を保存しました。');
    });
  }catch(e){fail(e);}
}
function completeSpin(){
  const prize=wheelItems[selected];spinning=false;$('open-history').disabled=false;
  $('spin-button').textContent='運だめしをする';$('spin-status').textContent='あなたに、福が訪れますように。';
  displayResult(prize);
  if(deferredState){const s=deferredState;deferredState=null;applyCloud(s);}refreshConnection();
}
async function reset(clear=false){
  try{
    const revision=clear?cloudState.revision:setupRevision;
    // Reset uses authoritative settings, never unsaved editor fields.
    const value=clear?cloud.toLegacy(cloudState):legacyState();
    await operation(()=>cloud.saveSettings(value,revision,clear));
    view='spin';setupRevision=null;if(cloudState)applyCloud(cloudState);show('spin');
    connectionStatus(clear?'抽選会をリセットしました。':'設定を保存しました。');
  }catch(e){$('setup-error').textContent=cloud.messageFor(e);fail(e);}
}
function numericValue(value) {
  const normalized = String(value).normalize('NFKC').replace(/,/g, '').trim();
  return /^\d+$/.test(normalized) ? Number(normalized) : NaN;
}

function field(label, value, handler, type = 'text') {
  const node = document.createElement('label');
  node.textContent = label;
  const input = document.createElement('input');
  input.type = 'text';
  input.value = Number.isNaN(value) ? '' : value;
  if (type === 'number') input.inputMode = 'numeric';
  const update = () => {
    const value = type === 'number' ? numericValue(input.value) : input.value;
    handler(value);
    input.removeAttribute('aria-invalid');
    $('setup-error').textContent = '';
  };
  input.addEventListener('input', update);
  input.addEventListener('change', update);
  node.append(input);
  return node;
}

function syncSettings() {
  $('people-fields').querySelectorAll('.field-row').forEach((row, index) => {
    const inputs = row.querySelectorAll('input');
    people[index].name = inputs[0].value.trim();
    people[index].base = numericValue(inputs[1].value);
  });
  $('prize-fields').querySelectorAll('.prize-row').forEach((row, index) => {
    const inputs = row.querySelectorAll('input');
    prizes[index].bonus = numericValue(inputs[0].value);
    prizes[index].slots = numericValue(inputs[1].value);
  });
  mode = $('mode').value;
}

let invalidField=null;
function reportSettingsError(message) {
  const target=invalidField;
  setTab(message.startsWith('参加者')?'people':'prizes');
  $('setup-error').textContent = message;
  if(target){target.setAttribute('aria-invalid','true');target.setAttribute('aria-describedby','setup-error');target.focus({preventScroll:true});target.scrollIntoView({block:'center',behavior:reduced?'auto':'smooth'});}
}
function validatePeople(){
  syncSettings();invalidField=null;
  document.querySelectorAll('#people-fields [aria-invalid]').forEach(el=>el.removeAttribute('aria-invalid'));
  const rows=$('people-fields').querySelectorAll('.field-row');
  for(const [i,person] of people.entries()){
    if(!person.name.trim()||person.name.length>80){invalidField=rows[i].querySelectorAll('input')[0];return `参加者${i+1}人目の名前を入力してください。`;}
    if(!Number.isSafeInteger(person.base)||person.base<0||person.base>1000000){invalidField=rows[i].querySelectorAll('input')[1];return `参加者${i+1}人目「${person.name}」の基本額を0〜1,000,000円の整数で入力してください。`;}
  }return '';
}
function renderSettings(){$('mode').value=mode;$('people-fields').replaceChildren();people.forEach((person,i)=>{const row=document.createElement('div');row.className='field-row';row.append(field('名前',person.name,value=>people[i].name=value),field('基本額（円）',person.base,value=>people[i].base=Number(value),'number'));$('people-fields').append(row);});$('prize-fields').replaceChildren();const total=prizes.reduce((s,p)=>s+p.slots,0);prizes.forEach((prize,i)=>{const row=document.createElement('div');row.className='prize-row';const heading=document.createElement('div');heading.className='prize-heading';const title=document.createElement('strong');title.textContent=prize.label;const chance=document.createElement('span');chance.id='chance-'+i;chance.textContent=(total?prize.slots/total*100:0).toFixed(1)+'%';heading.append(title,chance);const inputs=document.createElement('div');inputs.className='field-row';inputs.append(field('追加額（円）',prize.bonus,value=>prizes[i].bonus=Number(value),'number'),field('マス数',prize.slots,value=>{prizes[i].slots=Number(value);const count=prizes.reduce((s,p)=>s+p.slots,0);prizes.forEach((p,j)=>$('chance-'+j).textContent=(count?p.slots/count*100:0).toFixed(1)+'%');},'number'));row.append(heading,inputs);$('prize-fields').append(row);});}
function valid() {
  const personError=validatePeople();if(personError)return personError;
  for (const prize of prizes) {
    if (!Number.isSafeInteger(prize.slots) || prize.slots < 0 || prize.slots > 30) {
      return `${prize.label}のマス数を0〜30の整数で入力してください。`;
    }
    if (!Number.isSafeInteger(prize.bonus) || prize.bonus < 0 || prize.bonus > 1000000) {
      return `${prize.label}の追加額を0〜1,000,000円の整数で入力してください。`;
    }
  }
  const count = prizes.reduce((sum, prize) => sum + prize.slots, 0);
  if (!count) return '１マス以上設定してください。';
  if (mode === 'remove' && count < people.length) return '参加人数以上のマスを用意してください。';
  return '';
}
function setTab(name){tab=name;document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===name)));['people','prizes','review'].forEach(t=>$(t+'-panel').hidden=t!==name);$('setup-next').textContent={people:'ルーレットを設定する',prizes:'準備を確認する',review:'この設定で始める'}[name];if(name==='review'){const error=valid();if(error){reportSettingsError(error);return;}$('setup-error').textContent='';const base=people.reduce((s,p)=>s+p.base,0);const awards=prizes.flatMap(p=>Array(p.slots).fill(p.bonus)).sort((a,b)=>b-a);const bonus=mode==='remove'?awards.slice(0,people.length).reduce((a,b)=>a+b,0):Math.max(...awards)*people.length;$('review-count').textContent=people.length+'人';$('base-total').textContent=yen(base);$('bonus-total').textContent=yen(bonus);$('grand-total').textContent=yen(base+bonus);$('cash-note').textContent=prizes.every(p=>p.bonus%1000===0)?'追加用の千円札は最大 '+bonus/1000+'枚':'追加額に合わせて紙幣・硬貨を用意';}}
function renderPayout(){$('tickets').replaceChildren();$('unpaid').textContent='未配布 '+(results.length-paid.size)+'人 / 抽選済み '+results.length+'人';let total=0;results.forEach(result=>{const i=result.person;const card=document.createElement('article');card.className='ticket'+(paid.has(i)?' paid':'');const top=document.createElement('div');top.className='ticket-top';const title=document.createElement('strong');title.textContent=people[i].name;const label=document.createElement('span');label.textContent=prizes[result.prize].label;top.append(title,label);const breakdown=document.createElement('p');breakdown.className='breakdown';breakdown.textContent='基本 '+yen(people[i].base)+' ＋ 追加 '+yen(result.bonus);const sum=document.createElement('p');sum.className='sum';sum.textContent=yen(people[i].base+result.bonus);total+=people[i].base+result.bonus;const button=document.createElement('button');button.textContent=paid.has(i)?'渡し済み · 取り消す':'渡し済みにする';button.onclick=async()=>{try{const roundId=cloudState.roundId,value=!paid.has(i);await operation(()=>cloud.setPaid(i,value,roundId));connectionStatus('配布状況を保存しました。');}catch(e){fail(e);}};card.append(top,breakdown,sum,button);$('tickets').append(card);});$('payout-total').textContent=yen(total);}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{if(spinning)return;const name=b.dataset.view;if(storageBlocked&&name==='setup')return;if(name==='result'){const r=results.at(-1);if(r){current=r.person;displayResult(r.prize);}return;}if(name==='setup'&&results.length)return;if(name==='spin'&&view==='setup'){const error=valid();if(error){reportSettingsError(error);return;}}show(name);});document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>setTab(b.dataset.tab));$('spin-button').onclick=startSpin;$('next-button').onclick=()=>{show(pending().length?'spin':'finish');};$('player-select').onchange=e=>{if(spinning||operationBusy||drawn(Number(e.target.value)))return;current=Number(e.target.value);show('spin');};$('open-history').onclick=openHistory;$('finish-history').onclick=openHistory;$('payout-history').onclick=openHistory;$('payout-back').onclick=()=>show('spin');$('history-back').onclick=()=>show(historyBack);$('mode').onchange=e=>{mode=e.target.value;$('setup-error').textContent='';};$('add-person').onclick=()=>{if(people.length>=30)return;syncSettings();people.push({name:'',base:1000});renderSettings();};$('setup-next').onclick=()=>{if(storageBlocked||results.length)return;syncSettings();if(tab==='people'){const error=validatePeople();if(error){reportSettingsError(error);return;}setTab('prizes');return;}const error=valid();if(error){reportSettingsError(error);return;}$('setup-error').textContent='';if(tab==='prizes'){setTab('review');return;}reset();};function askPin(destination){if(spinning||operationBusy||!signedIn)return;if(view!=='pin')lastView=view;pinDestination=destination;$('pin-input').value='';$('pin-error').textContent='';show('pin');}$('admin-button').onclick=()=>askPin(results.length?'payout':'setup');$('open-payout').onclick=()=>askPin('payout');$('unlock').onclick=()=>{if(!cloudState||cloudState.phase!=='ready')return;$('pin-error').textContent='';if($('pin-input').value==='2027')show(pinDestination);else $('pin-error').textContent='PINが正しくありません。';};$('back').onclick=()=>show(lastView==='migration'&&cloudState?.phase==='ready'?'spin':lastView);$('reset-demo').onclick=()=>{if(operationBusy||spinning||storageBlocked)return;if(confirm('同期中のすべての端末の抽選履歴と配布状況をリセットします。続けますか？'))reset(true);};
show('login');
if(typeof p5==='undefined'){$('spin-button').textContent='p5.jsを読み込めませんでした';$('spin-status').textContent='ネット接続を確認して再読み込みしてください。';}else{
new p5(p=>{let size=360;p.setup=()=>{size=$('wheel').clientWidth||360;p.createCanvas(size,size).parent('wheel');p.pixelDensity(Math.min(devicePixelRatio,2));p.frameRate(30);$('fallback').hidden=true;$('spin-button').disabled=storageBlocked||operationBusy||!wheelItems.length;$('spin-button').textContent='運だめしをする';};p.windowResized=()=>{size=$('wheel').clientWidth||size;p.resizeCanvas(size,size);};p.draw=()=>{if(view!=='spin')return;p.clear();const now=performance.now();if(spinning){const t=Math.min(1,(now-spinStart)/(reduced?150:5300));angle=fromAngle+(toAngle-fromAngle)*(1-Math.pow(1-t,4));if(t>=1){angle=toAngle;completeSpin();}}p.push();p.translate(size/2,size/2);const r=size*.44;p.noStroke();p.fill('#090508');p.circle(0,7,r*2+20);const ctx=p.drawingContext;const rim=ctx.createLinearGradient(-r,-r,r,r);rim.addColorStop(0,'#94602b');rim.addColorStop(.25,'#ffe9ab');rim.addColorStop(.55,'#cb9947');rim.addColorStop(.8,'#fff0bb');rim.addColorStop(1,'#94602b');ctx.fillStyle=rim;p.circle(0,0,r*2+16);p.fill('#51131d');p.circle(0,0,r*2-3);p.push();p.rotate(angle);const count=wheelItems.length;for(let i=0;i<count;i++){const kind=wheelItems[i];const a=i*p.TWO_PI/count,b=(i+1)*p.TWO_PI/count;p.fill(['#f0dfb0','#9c2230','#d8a44c'][kind]);p.stroke('#eac87e');p.strokeWeight(1);p.arc(0,0,r*2-14,r*2-14,a,b,p.PIE);p.push();p.rotate((a+b)/2);p.translate(r*.66,0);p.rotate(p.HALF_PI);p.noStroke();p.fill(kind===1?'#ffedc0':'#642719');p.textAlign(p.CENTER,p.CENTER);p.textFont('serif');p.textSize(count>12?12:22);p.text(prizes[kind].label,0,0);p.pop();}p.pop();p.noStroke();for(let i=0;i<36;i++){const a=i*p.TWO_PI/36;const on=reduced||Math.sin(i*.7+now/250)>.1;p.fill(on?'#fff0b2':'#9e6b33');p.circle(Math.cos(a)*(r+3),Math.sin(a)*(r+3),4);}p.fill('#e7bd70');p.circle(0,0,65);p.fill('#6b1522');p.circle(0,0,55);p.fill('#fbe5a4');p.textFont('serif');p.textAlign(p.CENTER,p.CENTER);p.textSize(28);p.text('福',0,-1);p.fill('#fce8ab');p.stroke('#8b552c');p.strokeWeight(1);p.triangle(-11,-r-14,11,-r-14,0,-r+15);p.pop();};});
new p5(p=>{p.setup=()=>{p.createCanvas($('phone').clientWidth,$('phone').clientHeight).parent('fx');p.pixelDensity(1);p.frameRate(30);};p.windowResized=()=>p.resizeCanvas($('phone').clientWidth,$('phone').clientHeight);p.draw=()=>{p.clear();if(view!=='result'||reduced||performance.now()-celebration>6500)return;for(const particle of particles){particle.x+=particle.vx;particle.y+=particle.vy;particle.rot+=.04;p.push();p.translate(particle.x*p.width/430,particle.y);p.rotate(particle.rot);p.noStroke();p.fill(particle.color);p.rect(0,0,particle.size,particle.size*1.8);p.pop();}};});}


let accountEpoch=0;
cloud.observeAccount(user=>{
  const epoch=++accountEpoch;
  signedIn=!!user;
  cloudState=null;serverReady=false;deferredState=null;setupRevision=null;storageBlocked=true;
  $('account-tools').hidden=!user;$('admin-button').hidden=!user;
  $('pin-input').value='';$('login-password').value='';
  if(!user){people=[];prizes=[];results=[];paid=new Set();$('tickets').replaceChildren();$('history-list').replaceChildren();$('people-fields').replaceChildren();show('login');connectionStatus('同じアカウントでログインすると端末間で同期します。');refreshConnection();return;}
  connectionStatus('クラウドのデータを確認しています…');$('migration-title').textContent='抽選会を確認中';show('migration');$('initialize-cloud').disabled=true;
  cloud.observeState((s,confirmed)=>{
    if(epoch!==accountEpoch)return;
    serverReady=confirmed;
    if(!confirmed){refreshConnection();return;}
    if(!s){
      show('migration');$('initialize-cloud').disabled=false;
      let raw=null;try{raw=localStorage.getItem(STORAGE_KEY);}catch{}
      $('migration-title').textContent=raw?'保存データを引き継ぐ':'抽選会をはじめる';
      $('migration-copy').textContent=raw?'このブラウザーの保存データをクラウドへ移行します。元データは端末に残ります。':'作成後、管理メニューから参加者や金額を設定できます。';
      $('initialize-cloud').textContent=raw?'この端末のデータを移行する':'抽選会を作成する';
      connectionStatus('初回設定が必要です。');
    }else {applyCloud(s);connectionStatus('同期済み · 抽選と配布状況を端末間で共有します。');}
    refreshConnection();
  },e=>{if(epoch===accountEpoch){serverReady=false;refreshConnection();fail(e);}});
});
$('login-form').onsubmit=async e=>{
  e.preventDefault();
  $('login-error').textContent='';$('login-submit').disabled=true;
  try{
    const id=$('login-id').value.trim(),password=$('login-password').value;
    await cloud.login(id,password);
  }catch(e){$('login-error').textContent=cloud.messageFor(e);}
  finally{$('login-password').value='';$('login-submit').disabled=false;}
};
$('sign-out').onclick=async()=>{if(operationBusy||spinning)return;try{await cloud.logout();}catch(e){fail(e);}};
$('reload-cloud').onclick=()=>{if(!operationBusy&&!spinning)location.reload();};
function defaultLegacy(){return {version:1,people:names.map((name,i)=>({name,base:[3000,3000,2000,2000,1000,1000][i]})),prizes:[{label:'小吉',slots:3,bonus:0},{label:'中吉',slots:2,bonus:1000},{label:'大吉',slots:1,bonus:2000}],mode:'remove',results:[],paid:[],current:0};}
async function importInitial(value){
  if(operationBusy||!navigator.onLine)return;
  if(Number.isInteger(value.current)&&value.people[value.current])current=value.current;
  operationBusy=true;refreshConnection();$('initialize-cloud').disabled=true;
  try{
    const created=await cloud.initializeState(value);
    connectionStatus(created?'クラウドへの保存が完了しました。':'クラウドに既存の抽選会があるため、上書きしませんでした。');
  }catch(e){fail(e);}finally{operationBusy=false;$('initialize-cloud').disabled=false;if(deferredState){const s=deferredState;deferredState=null;applyCloud(s);}refreshConnection();}
}
$('initialize-cloud').onclick=async()=>{
  try{let raw;try{raw=localStorage.getItem(STORAGE_KEY);}catch{throw Error('端末の保存データを読めません。バックアップJSONから移行してください。');}
    await importInitial(raw?validateLegacy(JSON.parse(raw)):defaultLegacy());
  }catch(e){fail(e);}
};
function download(value,name){const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
$('export-cloud').onclick=()=>{try{if(cloudState)download(cloud.toLegacy(cloudState,current),'otoshidama-cloud-backup.json');else throw Error('同期後に保存してください。');}catch(e){fail(e);}};
$('export-local').onclick=()=>{try{const raw=localStorage.getItem(STORAGE_KEY);if(!raw)throw Error('このブラウザーに旧データはありません。');download(JSON.parse(raw),'otoshidama-local-backup.json');}catch(e){fail(e);}};
$('import-file').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  try{if(file.size>200000)throw Error('ファイルが大きすぎます。');if(cloudState?.phase==='ready')throw Error('クラウドに抽選会があるため上書きできません。別のアカウントへ移行してください。');await importInitial(validateLegacy(JSON.parse(await file.text())));}catch(e){fail(e);}finally{e.target.value='';}
};
addEventListener('offline',refreshConnection);
addEventListener('online',()=>{refreshConnection();if(serverReady&&cloudState)connectionStatus('再接続しました。更新はサーバーで確認してから確定します。');});
