/* Le budget affiché = total de la liste de courses, avec pots/flacons/bouteilles en entier. */
const {chromium}=require('playwright'),http=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const types={'.js':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json','.webmanifest':'application/json'};
const server=http.createServer((q,s)=>{const u=q.url.split('?')[0];const f=path.join(root,u==='/'?'index.html':u);try{s.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');s.end(fs.readFileSync(f))}catch{s.statusCode=404;s.end()}});
(async()=>{await new Promise(r=>server.listen(8158,'127.0.0.1',r));
const b=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox']});
try{const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('http://127.0.0.1:8158/');await p.locator('[data-vue=semaine]').click();await p.waitForSelector('.bandeau-budget .montant');
const num=t=>parseFloat(t.replace(/[^\d,]/g,'').replace(',','.'));
const banner=num(await p.locator('.bandeau-budget .montant').first().innerText());
await p.locator('[data-vue=courses]').click();const tot=num((await p.locator('.total-courses').innerText()).split(':')[1].split('\n')[0]);
const r={tot};
assert.ok(Math.abs(banner-r.tot)<0.011,'banner '+banner+' vs liste '+r.tot);
assert.ok(tot>40&&tot<300);
for(const[k,[q,pr]]of Object.entries(await p.evaluate(()=>CONDITIONNEMENTS)))assert.ok(q>0&&pr>0,k);
assert.deepEqual(errs,[]);console.log('ok budget paquets',JSON.stringify({banner,...r}))}finally{await b.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
