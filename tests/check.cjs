const fs = require('fs'), vm = require('vm'), assert = require('node:assert/strict');
const h = fs.readFileSync('index.html', 'utf8');
const els = { land: {}, zone: {}, finds: {}, parent0: {}, parent1: {}, outcome: {}, close: {} };
for (const [, k] of h.matchAll(/ id="(.*?)"/g)) els[k] = { value: '', checked: false, innerHTML: '', textContent: '', showModal() { } };
const context = vm.createContext({ document: { getElementById: k => els[k], documentElement: {}, addEventListener() { } }, location: { search: '' }, URLSearchParams, window: { addEventListener() { } }, localStorage: {}, console, assert, fs });
const run = code => vm.runInContext(code, context);
for (const [, file] of h.matchAll(/script src="(.*?)"/g)) run(fs.readFileSync(file, 'utf8'));
run(`
console.log('all',all,'total',data.length,'prices',data.filter(r=>has(r,'Price')).length,'shops',data.filter(r=>has(r,'Shop')||has(r,'Seed shop')||has(r,'PurchasePrice')).length,'original',data.filter(r=>r.i&&!r.rep).length)
assert.equal(new Set(data.map(r=>r.k)).size,data.length)
for(const r of data){
 assert.ok(r.n && (cats.includes(r.c)||r.m==="C"))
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
reset();$('extra').checked=true;setup();assert.equal($('count').textContent,mainRows.length);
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
context.slotKeys = Array.from(h.matchAll(/data-slot="([^"]+)"/g), m => m[1].replaceAll('&amp;', '&').replaceAll('&#x27;', "'").replaceAll('&quot;', '"'));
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
run(`
const books=data.filter(r=>r.c==='Books')
assert.equal(books.length,26);
for(const r of books){
 assert.ok(r.d && r.b && r.h);
 assert.equal(webImages[r.k][1],false);
 for(const lang of [false,true]){
   hu=lang;
   assert.ok(card(r).includes(esc(t(r.d,r.b))));
   details(r);assert.ok($('entry').innerHTML.includes(esc(t(r.d,r.b))));
 }
}
for(const r of data){
 if(r.i&&!r.rep)continue;
 const [id,illustration]=webImages[r.k];
 assert.ok(fs.existsSync(webAsset(id)),r.k);
 if(illustration)assert.ok(icon(r,114).includes('Szemléltető kép'));
}
for(const file of Object.values(zoneImages))assert.ok(fs.existsSync(webAsset(file)));
console.log('All books, local artwork and location maps OK');
`)
run(`
reset();
changeLanguage(false);
$('q').value='Chimera';render();assert.equal($('count').textContent,0);
assert(!cats.includes('Traits')&&!cats.includes('Guide'));
assert(!mainRows.some(r=>r.m==='C'));
for(const [n,c] of Object.entries({'Iron Fence (10)':'Fences','Egg':'Produce','Keg':'Machines','Duck Feather':'Produce','Cherry Bomb':'Explosives','Basic Fertilizer':'Fertilizers'}))assert.equal(items.get(n).c,c);
for(const [m,maps] of Object.entries(mapSets)){
 for(const [p,map] of maps.entries()){
  assert.ok(fs.existsSync('assets/atlas/'+map.src),map.src);
  for(const [i,z] of map.areas.entries()){
   assert.ok(z.x>=0&&z.x<=map.w&&z.y>=0&&z.y<=map.h,z.name);
   if(z.photo)assert(fs.existsSync('assets/atlas/'+z.photo));
   assert(terrain[z.type]);
   const panel=regionPanel(m,p,i);assert(panel.includes(esc(z.name)));
  }
 }
}
for(const m of ['V','S','E','R','L']){location.hash='#mod/'+m;navigate();assert(!$('modPage').hidden&&$('catalogue').hidden)}
for(const r of mainRows){
 if(r.c==='Animals')assert(farmProducts(r).includes('yieldTitle'),r.n);
 for(const [k,v] of r.f)if(typeof v==='string'){
  assert(!/BUILDINGS_CONSTRUCTED|PLAYER_|LOCATION_SEASON|HasSeenEvent|HasMod|AdditionalCrops|[{}]{2}|#\\d{3}|FlashShifter\\.|ILLEGAL|RSV\\.|HasFlag|EnableSpecial/.test(format(k,v)),r.n);
 }
}
for(const entries of recipesByInput.values())for(const {output}of entries.values())assert(output.unsellable||basePrice(output)!=null,output.n);
assert(farmProducts(items.get('Cow')).includes('345g'));
assert(farmProducts(items.get('Goose')).includes('700g'));
assert(usesList(items.get('Milk')).includes('Omelet'));
assert(processing(items.get('Apple')).includes('300g'));
assert(processing(items.get('Sturgeon')).includes('500g'));
console.log('Verified all map regions, conditions, recipes and farm animals.');
`)
run(`
const linked=new Set();
for(const [m,maps] of Object.entries(markets))for(const [j,shops]of maps.entries()){
 const world=mapSets[m][j];
 for(const shop of shops){
  assert(shop[0]>=0&&shop[0]<=world.w&&shop[1]>=0&&shop[1]<=world.h);
  for(const key of shop[4].split(' ')){assert(stock[key]?.length,key);linked.add(key)}
  const out=displayStock(shop,'','');
  assert(!/PLAYER_|BUILDINGS_CONSTRUCTED|SEASON |FlashShifter\\./.test(out.replace(/<[^>]*>/g,'')),shop[2]);
 }
}
assert.equal(linked.size,Object.keys(stock).length);
console.log(linked.size,'inventories',villagers.length,'people',villagers.filter(x=>routines[x.k]?.length).length,'with schedules',villagers.filter(x=>giftNames(x,0).length||giftNames(x,1).length).length,'with named gifts');
`)
run(`
for(const lang of [false,true]){
 hu=lang;
 for(const r of villagers){
  for(let i=0;i<5;i++)assert(giftPanel(r,i).length);
  assert(routinePanel(r).length);
  location.hash=href(r)+'/places';profile(r);
 }
}
console.log("Profiles verified");
`)
run(`
hu=false;
buildRoutes();
assert.equal(paths.get('#npcs'),'residents');
assert.equal(paths.get('#mod/R'),'maps/ridgeside-village');
assert.equal(paths.get('#item/vanilla.Abigail/daily'),'residents/abigail/daily-routine');
for(const [key,path] of paths){
 assert.ok(/^[a-z0-9/-]*$/.test(path),path);
 if(path&&!/^#mod\\/[A-Z]$/.test(key))assert.equal(routeKeys.get(path),key);
}
console.log('Verified clean URLs:',routeKeys.size);
`)
