import { writeFile } from 'node:fs/promises';
const rules = `rules_version = '2';
// Model: users/{uid}/state/current is the owner's private current lottery.
// Required: schemaVersion=1, ownerId (immutable UID), createdAt (immutable timestamp),
// updatedAt (server time), revision (0..1e9), roundId (UUID string <=64),
// people (1..30 {name:1..80,base:0..1e6}), prizes (3 {label:1..40,bonus:0..1e6,slots:0..30}),
// mode (keep/remove), results (keys 0..29 => {person,prize,bonus,time:timestamp}),
// paid (drawn person keys => bool), action (import/draw/paid/settings/reset), person (-1..29).
// counts (three nonnegative ints summing to result count), phase (migrating/ready),
// importId (64-character content hash), importCount (0..30, immutable migration metadata).
// Validation receipts contain updatedAt (request.time) only and validate five people each.
// No collection listing, public data, membership roles, or client-granted privileges.
// Results are immutable within a round. Updates validate only changed nested data;
// unchanged fields retain the validation established at creation (inductive invariant).
service cloud.firestore {
  match /databases/{database}/documents {
    function isAuthenticated() { return request.auth != null; }
    function isOwner(uid) { return isAuthenticated() && request.auth.uid == uid && request.auth.token.get('lotteryOperator',false) == true; }
    function uidUnchanged() { return request.resource.data.ownerId == request.auth.uid; }
    function uidNotModified() { return request.resource.data.ownerId == resource.data.ownerId; }
    function amount(n) { return n is int && n >= 0 && n <= 1000000; }
    function validPerson(p) {
      return p is map && p.keys().hasAll(['name','base']) && p.keys().hasOnly(['name','base'])
        && p.name is string && p.name.size() > 0 && p.name.size() <= 80 && amount(p.base);
    }
    function prize(p) {
      return p is map && p.keys().hasAll(['label','bonus','slots']) && p.keys().hasOnly(['label','bonus','slots'])
        && p.label is string && p.label.size() > 0 && p.label.size() <= 40
        && amount(p.bonus) && p.slots is int && p.slots >= 0 && p.slots <= 30;
    }
    function isValidState(d) {
      let fields = ['schemaVersion','ownerId','createdAt','updatedAt','revision','roundId','people','prizes','mode','results','paid','action','person','phase','importId','importCount','counts'];
      return d.keys().hasAll(fields) && d.keys().hasOnly(fields)
        && d.schemaVersion is int && d.schemaVersion == 1 && d.ownerId is string && d.ownerId.size() > 0 && d.ownerId.size() <= 128
        && d.createdAt is timestamp && d.updatedAt == request.time
        && d.revision is int && d.revision >= 0 && d.revision <= 1000000000
        && d.roundId is string && d.roundId.size() >= 20 && d.roundId.size() <= 64
        && d.people is list && d.people.size() >= 1 && d.people.size() <= 30
        && d.prizes is list && d.prizes.size() == 3 && d.mode in ['keep','remove']
        && d.results is map && d.results.size() <= d.people.size()
        && d.counts is list && d.counts.size() == 3 && d.counts[0] is int && d.counts[1] is int && d.counts[2] is int
        && d.counts[0] >= 0 && d.counts[1] >= 0 && d.counts[2] >= 0
        && d.counts[0]+d.counts[1]+d.counts[2] == d.results.size()
        && d.paid is map && d.paid.size() <= d.results.size()
        && d.person is int && d.person >= -1 && d.person < d.people.size()
        && d.phase in ['migrating','ready'] && d.importId is string && d.importId.size() == 64
        && d.importCount is int && d.importCount >= 0 && d.importCount <= d.people.size()
        && d.action in ['import','importResult','finishImport','draw','paid','settings','reset'];
    }
    function validSettings(d) {
      return prize(d.prizes[0]) && prize(d.prizes[1]) && prize(d.prizes[2])
        && d.prizes[0].slots+d.prizes[1].slots+d.prizes[2].slots > 0
        && (d.mode == 'keep' || d.prizes[0].slots+d.prizes[1].slots+d.prizes[2].slots >= d.people.size())
        && ${Array.from({length:6},(_,i)=>`getAfter(/databases/$(database)/documents/users/$(request.auth.uid)/validation/$(d.roundId)/groups/${i}).data.updatedAt == request.time`).join('\n        && ')};
    }
    function validResult(d,k,i) {
      let r=d.results[k];
      return r is map && r.keys().hasAll(['person','prize','bonus','time']) && r.keys().hasOnly(['person','prize','bonus','time'])
        && i < d.people.size() && r.person is int && r.person == i && r.prize is int && r.prize >= 0 && r.prize < 3
        && amount(r.bonus) && r.bonus == d.prizes[r.prize].bonus && r.time is timestamp
        && r.time >= timestamp.date(1970,1,1) && r.time <= request.time + duration.value(5,'m');
    }
    function validDraw(d,o) {
      let k=string(d.person);
      return d.person >= 0 && ((d.action == 'draw' && o.phase == 'ready' && d.phase == 'ready')
          || (d.action == 'importResult' && o.phase == 'migrating' && d.phase == 'migrating' && d.results.size() <= d.importCount))
        && d.diff(o).affectedKeys().hasOnly(['results','paid','counts','revision','updatedAt','action','person'])
        && !(k in o.results) && d.results.size() == o.results.size()+1
        && d.results.diff(o.results).affectedKeys().hasOnly([k]) && validResult(d,k,d.person)
        && ((d.action == 'draw' && d.results[k].time == request.time && d.paid == o.paid)
          || (d.action == 'importResult' && d.paid.diff(o.paid).affectedKeys().hasOnly([k])
            && (!(k in d.paid) || d.paid[k] is bool)))
        && d.counts[0] == o.counts[0]+(d.results[k].prize == 0 ? 1 : 0)
        && d.counts[1] == o.counts[1]+(d.results[k].prize == 1 ? 1 : 0)
        && d.counts[2] == o.counts[2]+(d.results[k].prize == 2 ? 1 : 0)
        && (d.mode == 'keep' || d.counts[d.results[k].prize] <= d.prizes[d.results[k].prize].slots);
    }
    function validPaid(d,o) {
      let k=string(d.person);
      return d.action == 'paid' && o.phase == 'ready' && k in o.results
        && d.diff(o).affectedKeys().hasOnly(['paid','revision','updatedAt','action','person'])
        && d.paid.diff(o.paid).affectedKeys().hasOnly([k]) && k in d.paid && d.paid[k] is bool;
    }
    function validNewRound(d,o) {
      return o.phase == 'ready' && d.action in ['reset','settings'] && d.person == -1 && d.roundId != o.roundId
        && d.results.size() == 0 && d.paid.size() == 0 && d.counts == [0,0,0]
        && d.diff(o).affectedKeys().hasOnly(['people','prizes','mode','roundId','results','paid','counts','revision','updatedAt','action','person'])
        && ((d.action == 'settings' && o.results.size() == 0 && validSettings(d))
          || (d.action == 'reset' && d.people == o.people && d.prizes == o.prizes && d.mode == o.mode));
    }
    match /users/{uid}/state/current {
      allow get: if isOwner(uid);
      allow create: if isOwner(uid) && uidUnchanged() && isValidState(request.resource.data)
        && request.resource.data.createdAt == request.time && request.resource.data.revision == 0
        && request.resource.data.action == 'import' && request.resource.data.person == -1
        && request.resource.data.phase == 'migrating' && request.resource.data.results.size() == 0 && request.resource.data.paid.size() == 0 && request.resource.data.counts == [0,0,0]
        && validSettings(request.resource.data);
      allow update: if isOwner(uid) && uidNotModified() && isValidState(request.resource.data)
        && request.resource.data.createdAt == resource.data.createdAt
        && request.resource.data.revision == resource.data.revision+1
        && (validDraw(request.resource.data,resource.data) || validPaid(request.resource.data,resource.data) || validNewRound(request.resource.data,resource.data)
          || (resource.data.phase == 'migrating' && request.resource.data.phase == 'ready'
            && request.resource.data.action == 'finishImport' && request.resource.data.person == -1
            && request.resource.data.results.size() == request.resource.data.importCount
            && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['phase','action','person','revision','updatedAt'])));
      allow delete: if false;
    }
    // Six bounded validation receipts atomically accompany initial settings or a
    // settings change. Each validates five people, keeping every evaluation below
    // Firestore's 1,000-expression limit. Receipts contain no participant data.
    ${Array.from({length:6},(_,g)=>`match /users/{uid}/validation/{roundId}/groups/${g} {
      allow create: if isOwner(uid)
        && request.resource.data.keys().hasAll(['updatedAt']) && request.resource.data.keys().hasOnly(['updatedAt'])
        && request.resource.data.updatedAt == request.time
        && validGroup${g}(uid,roundId);
      allow read,update,delete: if false;
    }
    function validGroup${g}(uid,roundId) {
      let s=getAfter(/databases/$(database)/documents/users/$(uid)/state/current).data;
      return s.roundId == roundId && s.updatedAt == request.time && s.action in ['import','settings']
        && ${Array.from({length:5},(_,j)=>`(s.people.size() <= ${g*5+j} || validPerson(s.people[${g*5+j}]))`).join('\n        && ')};
    }`).join('\n    ')}
    match /{document=**} { allow read,write: if false; }
  }
}
`;
await writeFile('firestore.rules',rules);
