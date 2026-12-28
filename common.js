// Gemeinsame Helfer für Liste und Anschauen-Seite
const LANGS = {
  sub: { label: 'SUB', long: 'Originalton mit englischen Untertiteln' },
  silent: { label:'Stummfilm', long:'Englische Zwischentitel' },
  dub: { label: 'DUB', long: 'DUB – Englische Synchronfassung' },
  en:  { label: 'Original (EN)', long: 'Englisches Original' },
  de:  { label: 'Deutsch', long: 'Deutsche Synchronfassung' },
  ja:  { label: 'Japanisch', long: 'Japanisch (Untertitel nicht garantiert)' },
};
const PICS = {
  orig:  { label: 'Original' },
  color: { label: 'Colorized' },
  bw:    { label: 'Schwarz-Weiß' },
};
const LANG_ORDER = ['sub', 'en', 'dub', 'de', 'ja', 'silent'];
const PIC_ORDER = ['orig', 'color', 'bw'];

function encPath(p) { return p.split('/').map(encodeURIComponent).join('/'); }
function archiveUrl(item, file) {
  return 'https://archive.org/download/' + encodeURIComponent(item) + (file ? '/' + encPath(file) : '');
}
function detailsUrl(item) { return 'https://archive.org/details/' + encodeURIComponent(item); }
function embedUrl(item, file) {
  return 'https://archive.org/embed/' + encodeURIComponent(item) + (file ? '/' + encPath(file) : '');
}
function sortedFilms() {
  return window.FILMS.map((f, i) => ({ ...f, _i: i })).sort((a, b) => a.year - b.year || a._i - b._i);
}
function filmThumb(f) {
  const s = f.sources.find(s => s.thumb && s.pic === 'orig') || f.sources.find(s => s.thumb);
  return s ? archiveUrl(s.item, s.thumb) : '';
}
function availability(f) {
  const langs = new Set(), pics = new Set();
  f.sources.forEach(s => { langs.add(s.lang); pics.add(s.pic); });
  return { langs, pics };
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Anker einer Kategorie auf der Info-Seite.
function pathAnchor(name) { return 'info.html#kat-' + name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-'); }
