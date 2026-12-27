// node check-catalog.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const context = vm.createContext({window:{}, URLSearchParams});
for (const file of ['films.js','extra.js','paths.js','common.js']) {
  vm.runInContext(fs.readFileSync(file, 'utf8'), context);
}
const films = context.window.FILMS;
const ids = new Set(films.map(f=>f.id));
assert.equal(ids.size,films.length);
const paths = vm.runInContext('paths',context);
const routeIds = paths.flatMap(p=>p[2]);
assert.deepEqual(new Set(routeIds),ids);
assert.equal(routeIds.length,films.length);
for (const film of films) {
  assert(film.cast.length && film.path>=0,film.id);
  if (film.line !== 'Godzilla' && film.sources.length) {
    assert(film.sources.some(s=>s.lang==='sub'),film.id);
  }
  for (const s of film.sources) {
    assert(s.item && s.stream && s.file,film.id);
    for(const t of s.tracks) {
      if (film.line !== 'Godzilla') assert(fs.readFileSync(t.src,'utf8').startsWith('WEBVTT'),film.id);
    }
  }
}
assert(films.find(f=>f.id==='godzilla-vs-megalon-1973').cast.includes('Jet Jaguar'));
console.log(films.length+' Filme in '+paths.length+' Ästen geprüft.');
