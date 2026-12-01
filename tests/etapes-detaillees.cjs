// Contrôle de cohérence des étapes détaillées (décembre 2026) :
// chaque recette détaillée a au moins 5 étapes, sans marqueur d'ingrédient inconnu,
// et les rappels adaptés aux portions par etapeAffichee() restent présents.
const assert=require('node:assert');
globalThis.window=globalThis;
require('../data/ingredients.js');
const saisons=[['../data/recipes-hiver.js','RECIPES_HIVER'],['../data/recipes-printemps.js','RECIPES_PRINTEMPS'],['../data/recipes-ete.js','RECIPES_ETE'],['../data/recipes-automne.js','RECIPES_AUTOMNE'],['../data/recipes-toute-annee.js','RECIPES_ANNEE']];
const phrases={h04:"1,5 l d'eau",h11:"4 ramequins",h14:"1,5 l d'eau",h21:"1 l d'eau",h33:"1,2 l d'eau",h49:"1 kg en rondelles pour 700 g de chair",h59:"1 l d'eau",a40:"1,2 l d'eau",t42:"800 g en coquille, soit 200 g de chair"};
let detaillees=0;
for(const [fichier,global_] of saisons){
  require(fichier);
  const R=globalThis[global_];
  assert.strictEqual(R.length,60,`${fichier}: 60 recettes attendues`);
  for(const r of R){
    assert.ok(Array.isArray(r.et)&&r.et.length>=3,`${r.i}: étapes présentes`);
    assert.ok(!r.et.join(' ').includes('??'),`${r.i}: ingrédient inconnu dans les étapes`);
    if(r.et.length>=5) detaillees++;
  }
  for(const [id,frag] of Object.entries(phrases)){
    const r=R.find(x=>x.i===id);
    if(r) assert.ok(r.et.join(' ').includes(frag),`${id}: rappel portionnable « ${frag} » présent`);
  }
}
console.log(`etapes-detaillees OK : ${detaillees}/300 recettes détaillées (>=5 étapes), rappels portionnables présents.`);

/* Images d'étapes : chaque image déclarée existe et correspond à une étape existante */
{
  const fs=require("fs"), path=require("path");
  globalThis.IMAGES_ETAPES=undefined;
  const ref=fs.readFileSync(path.join(__dirname,"..","data","references.js"),"utf8"); eval(ref);
  const rec=[].concat(globalThis.RECIPES_HIVER||[],globalThis.RECIPES_PRINTEMPS||[],globalThis.RECIPES_ETE||[],globalThis.RECIPES_AUTOMNE||[],globalThis.RECIPES_ANNEE||[]);
  let bad=[];
  for(const [id,steps] of Object.entries(globalThis.IMAGES_ETAPES||{})){
    const r=rec.find(x=>x.i===id);
    for(const s of steps){ if(!r||s<1||s>r.et.length||!fs.existsSync(path.join(__dirname,"..","assets","etapes",(globalThis.FICHIERS_ETAPES&&FICHIERS_ETAPES[`${id}-${s}`])||`${id}-${s}.webp`))) bad.push(id+"-"+s); }
  }
  if(bad.length){ console.error("images d'étapes invalides : "+bad.join(", ")); process.exit(1); }
  console.log("images-etapes OK : "+Object.values(globalThis.IMAGES_ETAPES||{}).reduce((a,v)=>a+v.length,0)+" images, toutes présentes");
}
