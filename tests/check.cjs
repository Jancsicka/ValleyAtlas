const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const h=fs.readFileSync('index.html','utf8');
const els={parent0:{},parent1:{},outcome:{},close:{}};
for(const [,k] of h.matchAll(/ id="(.*?)"/g))els[k]={value:'',checked:false,innerHTML:'',textContent:'',showModal(){}};
const context=vm.createContext({document:{getElementById:k=>els[k],documentElement:{},addEventListener(){}},location:{search:''},URLSearchParams,window:{addEventListener(){}},localStorage:{},console,assert,fs});
const run=code=>vm.runInContext(code,context);
for(const [,file]of h.matchAll(/script src="(.*?)"/g))run(fs.readFileSync(file,'utf8'));
run(`
console.log('all',all,'total',data.length,'prices',data.filter(r=>has(r,'Price')).length,'shops',data.filter(r=>has(r,'Shop')||has(r,'Seed shop')||has(r,'PurchasePrice')).length,'original',data.filter(r=>r.i&&!r.rep).length)
assert.equal(new Set(data.map(r=>r.k)).size,data.length)
for(const r of data){
 assert.ok(r.n && cats.includes(r.c))
 if(r.i)assert.ok(fs.existsSync('assets/'+r.i[0]+'.png'))
}
for(const lang of [false,true]){
 changeLanguage(lang)
 for(const r of data){
  assert.ok(card(r).length>100)
  for(const [key,val] of r.f)if(Array.isArray(val))for(const k of val)assert.ok(itemByKey.has(k)&&!/^#?-?[0-9]+$/.test(itemByKey.get(k).n),k)
  details(r);assert.ok($('entry').innerHTML.includes(esc(nm(r))))
  assert.equal(decodeURIComponent(href(r).slice(6)),r.k)
 }
}
assert.equal(pairs.size,44);assert.equal(traits.length,127);assert.equal(resultFor('Tinted','Mimic').n,'Chimera');
changeLanguage(false);location.hash='#traits';navigate();assert.ok($('outcome').innerHTML.includes('Chimera'));location.hash='#home';navigate();changeLanguage(true);
reset();$('q').value='gyemantponty';render();assert.ok($('grid').innerHTML.includes('Gyémántponty'));
reset();$('mod').value='V';$('q').value='parsnip';render();assert.ok($('grid').innerHTML.includes('20g'));assert.ok($('grid').innerHTML.includes('35g'));
reset();$('extra').checked=true;setup();assert.equal($('count').textContent,data.length);
console.log('OK');
`)
run(`
changeLanguage(false);
for(const r of data){
  details(r);
  const html=$('entry').innerHTML+card(r);
  assert.ok(!/target="_blank"|href="https?:/.test(html),r.n);
  assert.ok(!/[őűŐŰ]/.test(html.replace(/<[^>]*>/g,'')),r.n);
  for(const [,key] of html.matchAll(/href="#item\\/([^"]+)"/g))assert.ok(itemByKey.has(decodeURIComponent(key)),key);
}
for(const [key,zones] of Object.entries(fieldMaps)){
  assert.ok(itemByKey.has(key));
  for(const [id] of zones)assert.ok(fs.existsSync('assets/maps/'+id+'.svg'));
}
for(const [a,b,c,time] of [['Starfruit','Keg','Wine',10000],['Sturgeon','Preserves Jar','Caviar',6000],['Deep Sea Glass','Heavy Furnace','Refined Quartz',300]]){
  assert.ok(routes.get(items.get(a).k).some(o=>o.machine===b&&o.product===c&&o.time===time));
}
for(const [key,r] of pairs){
  const [a,b]=key.split('|');
  assert.equal(resultFor(b,a),r);
}
console.log('Verified',routes.size,'inputs and',Object.keys(fieldMaps).length,'maps')
`)
context.slotKeys=Array.from(h.matchAll(/data-slot="([^"]+)"/g),m=>m[1].replaceAll('&amp;','&').replaceAll('&#x27;',"'").replaceAll('&quot;','"'));
run(`
const keys=new Set(slotKeys);
assert.equal(keys.size,slotKeys.length);
for(const row of data){
  if(!row.i||row.rep||row.img)assert.ok(keys.has(row.k),row.k);
  for(const [id,name] of fieldMaps[row.k]||[]){
    const key='spot-'+id+'-'+row.k;
    assert.ok(keys.has(key),key);
    assert.ok(spotPhoto(row,id,name).includes('Image needed'));
  }
}
const flower=items.get('Mountain Mistbloom');
const spot='spot-8-'+flower.k;
changeLanguage(true);
details(flower);
assert.ok($('entry').innerHTML.includes('Kiegészítendő'));
pictures.set(spot,'assets/custom/kodvirag-erdo.png');
details(flower);
assert.ok($('entry').innerHTML.includes('src="assets/custom/kodvirag-erdo.png"'));
assert.ok($('entry').innerHTML.includes('spot-15-'+flower.k));
assert.ok($('entry').innerHTML.includes('this.nextElementSibling.hidden=false'));
const noPhoto=data.find(r=>!r.img&&!r.i);
assert.ok(icon(noPhoto,114).includes('Kiegészítendő'));
pictures.set(noPhoto.k,'assets/custom/test.png');
assert.ok(icon(noPhoto).includes('assets/custom/test.png'));
console.log('Verified image slots:',keys.size);
`)
