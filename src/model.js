export const STORAGE_KEY = 'otoshidama-2027-state-v3';
export const amount = n => Number.isSafeInteger(n) && n >= 0 && n <= 1000000;
export function validateLegacy(v) {
  if (!v || v.version !== 1 || !Array.isArray(v.people) || v.people.length < 1 || v.people.length > 30 ||
      !v.people.every(p => p && typeof p.name === 'string' && p.name.trim() && p.name.length <= 80 && amount(p.base)) ||
      !Array.isArray(v.prizes) || v.prizes.length !== 3 ||
      !v.prizes.every(p => p && typeof p.label === 'string' && p.label.trim() && p.label.length <= 40 && amount(p.bonus) && Number.isInteger(p.slots) && p.slots >= 0 && p.slots <= 30) ||
      !['keep', 'remove'].includes(v.mode) || !Array.isArray(v.results) || !Array.isArray(v.paid)) throw Error('保存データの形式が正しくありません。元データを保護して移行を停止しました。');
  const ids = new Set();
  for (const r of v.results) {
    if (!r || !Number.isInteger(r.person) || !v.people[r.person] || ids.has(r.person) || !Number.isInteger(r.prize) || !v.prizes[r.prize] || r.bonus !== v.prizes[r.prize].bonus || !Number.isSafeInteger(r.time) || r.time < 0 || r.time > Date.now() + 300000) throw Error('抽選履歴が不正です。移行を停止しました。');
    ids.add(r.person);
  }
  if (v.paid.some(i => !ids.has(i)) || new Set(v.paid).size !== v.paid.length) throw Error('配布状況が不正です。移行を停止しました。');
  const total = v.prizes.reduce((s, p) => s + p.slots, 0);
  if (!total || (v.mode === 'remove' && (total < v.people.length || v.prizes.some((p, i) => v.results.filter(r => r.prize === i).length > p.slots)))) throw Error('マス数と抽選履歴が一致しません。');
  return structuredClone(v);
}
export function slotsFor(state) {
  const results = Object.values(state.results);
  return state.prizes.flatMap((p, i) => Array(Math.max(0, p.slots - (state.mode === 'remove' ? results.filter(r => r.prize === i).length : 0))).fill(i));
}
export function randomIndex(length) {
  if (!Number.isInteger(length) || length < 1 || length > 90) throw Error('抽選できるマスがありません。');
  const bytes = new Uint32Array(1), max = Math.floor(4294967296 / length) * length;
  do { crypto.getRandomValues(bytes); } while (bytes[0] >= max);
  return bytes[0] % length;
}
export function shuffleSlots(slots, choose = randomIndex) {
  const order=[...slots];
  for(let i=order.length-1;i>0;i--){
    const j=choose(i+1);
    if(!Number.isInteger(j)||j<0||j>i)throw Error('ルーレットの並びを準備できませんでした。');
    [order[i],order[j]]=[order[j],order[i]];
  }
  return order;
}
export function layoutForResult(displayedSlots, actualSlots, prize, choose = randomIndex) {
  if(!actualSlots.includes(prize))throw Error('抽選結果とルーレットのマスが一致しません。');
  const signature=slots=>[...slots].sort((a,b)=>a-b).join(',');
  // A competing device may have consumed a slot after this wheel was displayed.
  const slots=signature(displayedSlots)===signature(actualSlots)?[...displayedSlots]:shuffleSlots(actualSlots,choose);
  const matches=slots.flatMap((value,index)=>value===prize?[index]:[]);
  const position=choose(matches.length);
  if(!Number.isInteger(position)||position<0||position>=matches.length)throw Error('停止するマスを確認できませんでした。');
  return {slots,selected:matches[position]};
}
export function prepareDraw(state, person, roundId, choose = randomIndex) {
  if (state.roundId !== roundId) throw Error('別の端末で抽選会が変更されました。再確認してください。');
  if (!Number.isInteger(person) || !state.people[person]) throw Error('参加者を確認してください。');
  if (state.results[String(person)]) return { existing: true, result: state.results[String(person)], state };
  const slots = slotsFor(state), selected = choose(slots.length), prize = slots[selected];
  if (!Number.isInteger(selected) || prize === undefined) throw Error('抽選結果が範囲外です。');
  return { existing: false, slots, selected, result: { person, prize, bonus: state.prizes[prize].bonus }, state };
}
