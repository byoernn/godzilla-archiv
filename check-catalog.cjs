// node check-catalog.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const context=vm.createContext({window:{},URLSearchParams});
for(const file of ['films.js','extra.js','program.js','streams.js','quellen.js','library.js','plattformen.js','paths.js','common.js','karte-info.js']){
  vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
}
const films=context.window.FILMS;
const ids=new Set(films.map(f=>f.id));
const routes=vm.runInContext('paths',context);
const routeIds=routes.flatMap(p=>p[2]);
assert.deepEqual(new Set(routeIds),ids);
assert.equal(routeIds.length,films.length);
assert.equal(ids.size,films.length);
let episodes=0,available=0;
const used=new Set();
for(const f of films){
  assert(f.cast.length && f.path>=0,f.id);
  if(f.episodes){
    assert(f.episodes.length);
    assert.equal(new Set(f.episodes.map(e=>e.code)).size,f.episodes.length);
    episodes+=f.episodes.length;
    available+=f.episodes.filter(e=>e.sources.length).length;
  }
  for(const [i,entry] of (f.episodes || [f]).entries()){
    const key=entry.ep?entry.id+'-'+entry.ep:entry.id;
    used.add(key);
    if(f.episodes) assert.equal(entry.ep,i+1);
    assert(entry.title && !entry.title.includes('undefined'),key);
    // Gibt es Originalton mit UT, steht er an erster Stelle.
    if(entry.sources.some(s=>s.lang==='sub')) assert.equal(entry.sources[0].lang,'sub',key);
    for(const s of entry.sources){
      if(s.platform){assert.match(context.platformUrl(s),/^https:\/\//);continue;}
      assert(s.item && s.stream && s.file,key);
      for(const t of s.tracks) {
        if(f.line!=='Godzilla'||f.title_ja===f.kind) assert(fs.readFileSync(t.src,'utf8').startsWith('WEBVTT'),key);
      }
    }
  }
}
for(const key of vm.runInContext('Object.keys(archiveStreams)',context))assert(used.has(key),key);
const zone=films.find(f=>f.id==='zone');
assert.equal(zone.episodes.length,26);
assert.equal(zone.episodes.filter(e=>e.cast.includes('Godzilla')).map(e=>e.ep).join(','),'4,11,15,21,25');
assert(films.find(f=>f.id==='godzilla-vs-megalon-1973').cast.includes('Jet Jaguar'));
console.log(films.length+' Einträge, '+episodes+' Folgen, davon '+available+' mit Quelle.');
for(const key of vm.runInContext('Object.keys(bili)',context))assert(used.has(key),key);
const rebirth=films.find(f=>f.id==='g-rebirth');
assert.match(context.platformUrl(rebirth.episodes[0].sources[0]),/^https:\/\/www\.bilibili\.tv\/en\/video\/\d+$/);
assert(!context.formatMatches(rebirth.episodes[0],new Set(['play'])));
const ultra=films.find(f=>f.id==='ultra-q');
const color=new Set(['color']);
assert.equal(context.choiceFor(ultra.episodes[2],color).lang,'dub');
assert(!context.formatMatches(ultra.episodes[2],new Set(['color','sub'])));
assert.equal(context.watchLink(zone.episodes[3],new URLSearchParams('view=tree')),'watch.html?view=tree&film=zone&ep=4');
const shin=films.find(f=>f.id==='shin-ultra');
assert.match(context.platformUrl(shin.sources[0]),/^https:\/\/www\.bitchute\.com\/video\/[a-zA-Z0-9]+$/);
assert(!context.formatMatches(shin,new Set(['play'])));
const original=films.find(f=>f.id==='godzilla-1954');
assert(original.sources.some(s=>s.platform==='BitChute' && s.pic==='color' && s.lang==='sub'));
assert(!context.choiceFor(original,new Set(['color','play'])).external);
// Jede Kategorie der Kaiju-Karte hat eine Erklärung auf der Info-Seite.
const info=vm.runInContext('pathInfo',context);
for(const [name] of routes) assert(info[name]?.[0] && info[name]?.[1],'Erklärung fehlt: '+name);
assert.equal(Object.keys(info).length,routes.length);
