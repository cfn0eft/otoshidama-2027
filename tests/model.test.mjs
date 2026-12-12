import test from 'node:test';
import assert from 'node:assert/strict';
import { validateLegacy, slotsFor, prepareDraw, randomIndex, shuffleSlots, layoutForResult } from '../src/model.js';
export const legacy = () => ({ version:1,people:[{name:'太郎',base:1000},{name:'花子',base:2000}],prizes:[{label:'小吉',bonus:0,slots:1},{label:'中吉',bonus:1000,slots:1},{label:'大吉',bonus:2000,slots:0}],mode:'remove',results:[],paid:[],current:0 });
test('legacy data preserves settings, exact results, payment and selected person',()=>{
  const v=legacy();v.results=[{person:1,prize:1,bonus:1000,time:Date.now()-1000}];v.paid=[1];v.current=0;
  assert.deepEqual(validateLegacy(v),v);
});
test('reject corrupt migration without mutating input',()=>{
  for(const change of [v=>v.results.push({person:0,prize:2,bonus:2000,time:0}),v=>v.paid.push(1),v=>v.people[0].base=-1,v=>v.people[0].name='a'.repeat(81),v=>v.results.push({person:0,prize:0,bonus:10,time:0}),v=>v.prizes[1].slots=0]){
    const v=legacy();change(v);assert.throws(()=>validateLegacy(v));
  }
});
test('remove / keep weights and idempotent repeated person',()=>{
  const state={...legacy(),results:{},roundId:'round'};
  assert.deepEqual(slotsFor(state),[0,1]);
  const draw=prepareDraw(state,1,'round',()=>1);assert.equal(draw.result.prize,1);
  state.results['1']={...draw.result,time:0};
  assert.deepEqual(slotsFor(state),[0]);
  assert.equal(prepareDraw(state,1,'round',()=>{throw Error('must not reroll');}).existing,true);
  state.mode='keep';assert.deepEqual(slotsFor(state),[0,1]);
  assert.throws(()=>prepareDraw(state,0,'stale'));
});
test('crypto sampling returns only valid slots',()=>{
  assert.throws(()=>randomIndex(0));for(let i=0;i<100;i++)assert.ok(randomIndex(90)<90);
});
test('shuffle reaches every three-slot ordering without changing slot counts or input',()=>{
  const original=[0,1,2],orders=new Set();
  for(let a=0;a<3;a++)for(let b=0;b<2;b++){
    const choices=[a,b];const order=shuffleSlots(original,()=>choices.shift());
    orders.add(order.join(','));assert.deepEqual([...order].sort(),original);
  }
  assert.equal(orders.size,6);assert.deepEqual(original,[0,1,2]);
  const weighted=[0,0,0,0,0,0,0,1,1,2];
  assert.deepEqual(shuffleSlots(weighted,()=>0).sort(),weighted);
  assert.deepEqual(shuffleSlots([]),[]);assert.deepEqual(shuffleSlots([2]),[2]);
});
test('wheel preserves the displayed order and stops only on the already saved prize',()=>{
  const displayed=[1,0,2,0,1,0],actual=[0,0,0,1,1,2];
  for(const prize of [0,1,2]){
    const positions=displayed.flatMap((p,i)=>p===prize?[i]:[]);
    for(let i=0;i<positions.length;i++){
      const layout=layoutForResult(displayed,actual,prize,()=>i);
      assert.deepEqual(layout.slots,displayed);assert.equal(layout.selected,positions[i]);
      assert.equal(layout.slots[layout.selected],prize);
    }
  }
});
test('concurrent changes redraw the current pool and never reroll a saved prize',()=>{
  const state={...legacy(),prizes:[{label:'小吉',bonus:0,slots:7},{label:'中吉',bonus:1000,slots:2},{label:'大吉',bonus:2000,slots:1}],results:{},roundId:'round'};
  const actual=slotsFor(state),displayed=shuffleSlots(actual,()=>0);
  for(let pick=0;pick<actual.length;pick++){
    const saved=prepareDraw(state,0,'round',()=>pick);
    const layout=layoutForResult(displayed,saved.slots,saved.result.prize,()=>0);
    assert.equal(layout.slots[layout.selected],actual[pick]);
  }
  const changed=[0,0,1,2],layout=layoutForResult(displayed,changed,2,()=>0);
  assert.deepEqual([...layout.slots].sort(),changed);assert.equal(layout.slots[layout.selected],2);
  assert.throws(()=>layoutForResult(displayed,[0,1],2));
  const already={...state,results:{'0':{person:0,prize:2,bonus:2000,time:0}}};
  assert.equal(prepareDraw(already,0,'round',()=>{throw Error('must not reroll');}).existing,true);
});
