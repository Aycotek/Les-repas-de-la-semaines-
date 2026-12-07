/* Règle du 2026-12-07 : un plat remplacé ne revient jamais dans la même semaine.
   L'historique est gardé par semaine uniquement. node tests/remplacement-historique.cjs */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..');
const store={},els={};
const el=s=>els[s]||= {innerHTML:'',textContent:'',value:'',classList:{toggle(){},add(){}},addEventListener(){},setAttribute(){},querySelector(){return el('child')},dataset:{}};
const ctx={console,Date,Math,JSON,module:{exports:{}},navigator:{},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v},document:{querySelector:el,querySelectorAll:()=>[],addEventListener(){}}};ctx.globalThis=ctx;
vm.createContext(ctx);
for(const f of ['references','ingredients','recipes-hiver','recipes-printemps','recipes-ete','recipes-automne','recipes-toute-annee'])vm.runInContext(fs.readFileSync(path.join(root,'data',f+'.js'),'utf8'),ctx);
for(const f of ['allergenes','illustrations'])vm.runInContext(fs.readFileSync(path.join(root,f+'.js'),'utf8'),ctx);
vm.runInContext(fs.readFileSync(path.join(root,'app.js'),'utf8'),ctx);
const a=ctx.module.exports;let n=0;
const test=(name,fn)=>{try{fn();n++;console.log('  ok -',name);}catch(e){console.error('  KO -',name,e.message);process.exitCode=1;}};

a.setSemaine(new Date(2026,11,7)); // semaine du 7 déc 2026
const mois=a.getPlan?12:12;
const plan=a.genererPlan(12,42);

test('relancer sans historique ne change que le plat visé',()=>{
  const r=a.relancerRepas(plan,3,12,1001);
  assert.equal(r.length,plan.length);
  assert.ok(r.every((id,j)=>j===3||id===plan[j]));
  assert.notEqual(r[3],plan[3]);
});

test('un plat dans l historique ne revient pas au remplacement',()=>{
  const r1=a.relancerRepas(plan,3,12,1001,[plan[3]]);
  assert.notEqual(r1[3],plan[3]);
  const r2=a.relancerRepas(r1,3,12,1002,[plan[3],r1[3]]);
  assert.notEqual(r2[3],plan[3]);
  assert.notEqual(r2[3],r1[3]);
});

test('répéter le remplacement 30 fois : jamais un plat déjà remplacé ni déjà présent',()=>{
  let courant=plan.slice();const vus=[plan[3]];
  for(let k=0;k<30;k++){
    const suivant=a.relancerRepas(courant,3,12,2000+k,vus);
    if(suivant[3]===courant[3])break; // plus de candidat : arrêt honnête
    assert.ok(!vus.includes(suivant[3]),'retour d un plat remplacé : '+suivant[3]);
    assert.ok(!suivant.slice(0,3).concat(suivant.slice(4)).includes(suivant[3])||suivant[3]===courant[3],'doublon dans la semaine');
    vus.push(suivant[3]);courant=suivant;
  }
  assert.ok(vus.length>3,'trop peu de remplacements possibles : '+vus.length);
});

test('historique plein : le plan reste inchangé plutôt que de faire revenir un plat',()=>{
  const tous=a.poolDuMois(12,a.getProfil().exclusions).map(r=>r.i);
  const exclus=tous.filter(id=>!plan.includes(id));
  const r=a.relancerRepas(plan,3,12,1001,exclus);
  assert.deepEqual(r,plan);
});

test('memoriserRemplace / remplacesSemaine : enregistrement sans doublon',()=>{
  a.memoriserRemplace(plan[0]);a.memoriserRemplace(plan[0]);a.memoriserRemplace(plan[1]);
  assert.deepEqual(a.remplacesSemaine().sort(),[plan[0],plan[1]].sort());
});

test('l historique est propre à la semaine : absente la semaine suivante',()=>{
  assert.ok(a.remplacesSemaine().length>0);
  a.setSemaine(new Date(2026,11,14));
  assert.deepEqual(a.remplacesSemaine(),[]);
  a.setSemaine(new Date(2026,11,7));
  assert.deepEqual(a.remplacesSemaine().sort(),[plan[0],plan[1]].sort());
});

test('un id inconnu n est pas enregistré',()=>{
  const avant=a.remplacesSemaine().length;
  a.memoriserRemplace('id_inexistant');a.memoriserRemplace(42);a.memoriserRemplace(null);
  assert.equal(a.remplacesSemaine().length,avant);
});

console.log('remplacement-historique :',n,'tests ok');
