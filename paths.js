// Reihenfolge innerhalb der Pfade ist eine Sichtungsempfehlung.
// US-Umschnitte stehen als Alternativen direkt am zugehörigen Film.
const paths = [
  ['Shōwa', 'Ab 1954 · lose verbunden. Die US-Fassungen kannst du überspringen.', [
    'godzilla-1954','godzilla-kotm-1956','godzilla-raids-again-1955','king-kong-vs-godzilla-1962',
    'mothra-vs-godzilla-1964','ghidorah-1964','invasion-astro-monster-1965','ebirah-1966',
    'son-of-godzilla-1967','destroy-all-monsters-1968','all-monsters-attack-1969','godzilla-vs-hedorah-1971',
    'godzilla-vs-gigan-1972','godzilla-vs-megalon-1973','godzilla-vs-mechagodzilla-1974','terror-of-mechagodzilla-1975']],
  ['Heisei', 'Nach Godzilla (1954) direkt mit The Return of Godzilla fortfahren.', [
    'return-of-godzilla-1984','godzilla-1985','godzilla-vs-biollante-1989','godzilla-vs-king-ghidorah-1991',
    'godzilla-vs-mothra-1992','godzilla-vs-mechagodzilla-ii-1993','godzilla-vs-spacegodzilla-1994','godzilla-vs-destoroyah-1995']],
  ['USA 1998','Eigenständiger Neustart.',['godzilla-1998']],
  ['Millennium · Einzelgeschichten','Drei separate Einstiege. Megaguirus und GMK greifen 1954 auf.',[
    'godzilla-2000-1999','godzilla-x-megaguirus-2000','gmk-2001'],true],
  ['Kiryu','Nach Godzilla (1954). Mothra (1961) liefert Hintergrund für Tokyo S.O.S.',[
    'godzilla-against-mechagodzilla-2002','tokyo-sos-2003']],
  ['Final Wars','Eigenständiges Jubiläumsabenteuer.',['final-wars-2004']],
  ['MonsterVerse','Nach Kinostart. Skull Island spielt früher und ist auch einzeln verständlich.',[
    'godzilla-2014','skull-island','kotm-2019','godzilla-vs-kong-2021','godzilla-x-kong-2024']],
  ['Shin','Eigenständiger Neustart.',['shin-godzilla-2016']],
  ['Anime-Trilogie','Eigene Zukunftsgeschichte in drei Teilen.',[
    'planet-of-the-monsters-2017','city-on-the-edge-2018','planet-eater-2018']],
  ['Minus One','Eigene Zeitlinie im Japan der Nachkriegszeit.',['minus-one-2023','minus-zero-2026']],
  ['Mothra · Original','Einzeln oder als Vorgeschichte zu Mothra vs. Godzilla (1964).',['mothra']],
  ['Rebirth of Mothra','Neue Trilogie ohne Vorwissen.',['rebirth','rebirth-2','rebirth-3']],
  ['Tōhō · Einzelgeschichten','Unabhängig wählbar. Einige Monster tauchen später bei Godzilla auf.',[
    'rodan','mysterians','varan','gorath','atragon','dogora','kong-escapes'],true],
  ['Frankenstein','Locker verbunden. Der zweite Film variiert die Vorgeschichte.',[
    'baragon','gargantuas']],
  ['Gamera · Shōwa','Eigene Reihe. Super Monster verwendet viele Rückblenden.',[
    'gamera','barugon','gyaos','viras','guiron','jiger','zigra','super-monster']],
  ['Gamera · Heisei','Neustart mit durchgehender Handlung.',[
    'guardian','legion','iris']],
  ['Gamera the Brave','Unabhängiger Neustart.',['brave']]
];

const monsters = {
 'godzilla-raids-again-1955':'Anguirus',
 'king-kong-vs-godzilla-1962':'King Kong, Giant Octopus',
 'mothra-vs-godzilla-1964':'Mothra',
 'ghidorah-1964':'King Ghidorah, Mothra, Rodan',
 'invasion-astro-monster-1965':'King Ghidorah, Rodan',
 'ebirah-1966':'Ebirah, Mothra, Giant Condor',
 'son-of-godzilla-1967':'Minilla, Kamacuras, Kumonga',
 'destroy-all-monsters-1968':'Minilla, Anguirus, Rodan, Mothra, Varan, Baragon, Manda, Gorosaurus, Kumonga, King Ghidorah',
 'all-monsters-attack-1969':'Minilla, Gabara, Kamacuras, Kumonga, Ebirah, Anguirus, Gorosaurus, Manda, Giant Condor',
 'godzilla-vs-hedorah-1971':'Hedorah',
 'godzilla-vs-gigan-1972':'Gigan, King Ghidorah, Anguirus',
 'godzilla-vs-megalon-1973':'Jet Jaguar, Megalon, Gigan, Anguirus',
 'godzilla-vs-mechagodzilla-1974':'Mechagodzilla, King Caesar, Anguirus',
 'terror-of-mechagodzilla-1975':'Mechagodzilla, Titanosaurus',
 'return-of-godzilla-1984':'Shockirus', 'godzilla-1985':'Shockirus',
 'godzilla-vs-biollante-1989':'Biollante',
 'godzilla-vs-king-ghidorah-1991':'King Ghidorah, Mecha-King Ghidorah, Godzillasaurus, Dorat',
 'godzilla-vs-mothra-1992':'Mothra, Battra',
 'godzilla-vs-mechagodzilla-ii-1993':'Mechagodzilla, Fire Rodan, Baby Godzilla',
 'godzilla-vs-spacegodzilla-1994':'SpaceGodzilla, Little Godzilla, Moguera',
 'godzilla-vs-destoroyah-1995':'Destoroyah, Godzilla Junior',
 'godzilla-1998':'Baby Godzilla, Zilla',
 'godzilla-2000-1999':'Orga, Millennian',
 'godzilla-x-megaguirus-2000':'Megaguirus, Meganula, Meganulon',
 'gmk-2001':'Mothra, Baragon, King Ghidorah',
 'godzilla-against-mechagodzilla-2002':'Kiryu, Mechagodzilla, Mothra, Gaira',
 'tokyo-sos-2003':'Kiryu, Mechagodzilla, Mothra, Kamoebas',
 'final-wars-2004':'Mothra, Rodan, Anguirus, King Caesar, Gigan, Zilla, Hedorah, Minilla, Ebirah, Kumonga, Kamacuras, Manda, Monster X, Keizer Ghidorah',
 'planet-of-the-monsters-2017':'Godzilla Earth, Godzilla Filius, Servum',
 'city-on-the-edge-2018':'Godzilla Earth, Mechagodzilla City, Servum',
 'planet-eater-2018':'Godzilla Earth, King Ghidorah, Mothra, Servum',
 'godzilla-2014':'MUTO',
 'kotm-2019':'Mothra, Rodan, King Ghidorah, Behemoth, Scylla, Methuselah, MUTO, King Kong',
 'godzilla-vs-kong-2021':'King Kong, Mechagodzilla, Skullcrawler, Warbat, Hellhawk',
 'godzilla-x-kong-2024':'King Kong, Skar King, Shimo, Suko, Mothra, Tiamat, Scylla, Drownviper, Wart Dog'
};
const aliases = {
 'godzilla-vs-megalon-1973':'King Kong – Dämonen aus dem Weltall',
 'rodan':'Die fliegenden Monster von Osaka',
 'varan':'Varan the Unbelievable', 'baragon':'Frankenstein Conquers the World',
 'gargantuas':'Frankenstein – Zweikampf der Giganten', 'barugon':'Dragon Wars',
 'atragon':'U 2000', 'mothra':'Mothra bedroht die Welt'
};
const alternatives = new Set(['godzilla-kotm-1956','godzilla-1985']);
for (const f of window.FILMS) {
  f.cast = f.cast || ['Godzilla', ...(monsters[f.id] || '').split(', ').filter(Boolean)];
  f.path = paths.findIndex(p => p[2].includes(f.id));
  f.line = f.line || 'Godzilla';
}
function routeFor(f) {
  return f.path < 0 ? [f] : paths[f.path][2].map(id => window.FILMS.find(x => x.id === id));
}
function catalogParams(p) {
  const result = new URLSearchParams();
  for (const k of ['view','line','q','kaiju','filters','path']) if (p.get(k)) result.set(k,p.get(k));
  return result;
}
function watchLink(f, p) {
  const out = catalogParams(p);
  out.set('film',f.id);
  return 'watch.html?' + out;
}
