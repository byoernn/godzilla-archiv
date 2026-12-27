const $ = id => document.getElementById(id);
const lines = ['Alle Reihen','Godzilla','Mothra','Tōhō','Gamera','MonsterVerse'];
const films = sortedFilms();
const params = new URLSearchParams(location.search);
const active = new Set((params.get('filters') || '').split(',').filter(Boolean));
const names = [...new Set(films.flatMap(f => f.cast))].sort((a,b) => a.localeCompare(b,'de'));
for (const name of names) $('kaiju').add(new Option(name,name));
for (const line of lines) $('line').add(new Option(line,line));
$('q').value = params.get('q') || '';
$('kaiju').value = names.includes(params.get('kaiju')) ? params.get('kaiju') : '';
let view = ['all','tree'].includes(params.get('view')) ? params.get('view') : 'main';
$('line').value = view === 'main' ? 'Godzilla' : lines.includes(params.get('line')) ? params.get('line') : lines[0];

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]/gu,'');
}
function matches(f) {
  const {langs,pics} = availability(f);
  for (const k of active) {
    if (k === 'play' ? !f.sources.some(s=>!s.external) : k === 'color' ? !pics.has('color') : !langs.has(k)) return false;
  }
  if (active.has('play') && ['de','sub','dub'].some(k=>active.has(k) && !f.sources.some(s=>s.lang===k && !s.external))) return false;
  if ($('line').selectedIndex && f.line !== $('line').value &&
      !($('line').value === 'MonsterVerse' && paths[f.path]?.[0] === 'MonsterVerse')) return false;
  if ($('kaiju').value && !f.cast.includes($('kaiju').value)) return false;
  const text = normalize([f.title,f.title_ja,f.year,f.era,f.line,aliases[f.id],paths[f.path]?.[0],...f.cast].join(' '));
  return $('q').value.trim().split(/\s+/).every(t => text.includes(normalize(t)));
}
function badges(f) {
  const {langs,pics} = availability(f);
  const items = [['sub','O-Ton + UT'],['de','DE'],['en','EN'],['dub','DUB'],['ja','JP']];
  if (!f.sources.length) return '<span class="b pending">O-Ton + UT offen</span>';
  const labels = items.filter(([key])=>langs.has(key));
  if (pics.has('color')) labels.push(['color','Colorized']);
  if (pics.has('bw')) labels.push(['bw','S/W']);
  if (f.sources.some(s=>s.external)) labels.push(['pending','MKV extern']);
  return labels.map(([key,label])=>`<span class="b ${key}">${label}</span>`).join('');
}
function card(f,p,tree=false) {
  const thumb = tree ? '' : filmThumb(f);
  const title = esc(f.title);
  const preferred = ['sub','de','dub'].find(k => active.has(k));
  const link = watchLink(f,p) + (preferred ? '&lang='+preferred : '');
  const meta = [alternatives.has(f.id) ? 'Alternative US-Fassung' : '',tree ? '' : paths[f.path]?.[0],tree ? '' : f.title_ja].filter(Boolean).join(' · ');
  return `<li><a class="film" href="${esc(link)}">
    <div class="yr">${f.year}</div>
    ${!tree ? (thumb ? `<img class="th" alt="" loading="lazy" src="${esc(thumb)}">` : '<div class="th placeholder">怪獣</div>') : ''}
    <div><h2>${title}</h2><div class="sub">${esc(meta)}</div>
    ${tree ? '' : `<div class="cast">${esc(f.cast.join(' · '))}</div>`}</div>
    <div class="badges">${badges(f)}</div></a></li>`;
}
function render() {
  const p = new URLSearchParams({view});
  if ($('line').selectedIndex) p.set('line',$('line').value);
  if ($('q').value) p.set('q',$('q').value);
  if ($('kaiju').value) p.set('kaiju',$('kaiju').value);
  if (active.size) p.set('filters',[...active].join(','));
  history.replaceState(null,'','?'+p);
  document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed', b.dataset.view===view));
  document.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',active.has(b.dataset.f)));
  const found = films.filter(matches);
  $('count').textContent = found.length+' von '+films.length+' Einträgen';
  $('guide').textContent = view === 'tree'
    ? 'Jeder Ast ist eine eigene Sichtungsempfehlung. Von oben nach unten lesen. Filter blenden andere Filme aus.'
    : 'Nach Kinostart · UT = englische Untertitel · DE = deutsche Tonspur · Web = im Browser · MKV = externer Player';
  let html = '';
  if (view === 'tree') {
    for (const [i,[name,note,ids,independent]] of paths.entries()) {
      const group = ids.map(id=>found.find(f=>f.id===id)).filter(Boolean);
      if (!group.length) continue;
      const roots = {Heisei:['godzilla-1954'], Kiryu:['godzilla-1954','mothra']};
      const links = (roots[name] || []).map(id=>films.find(f=>f.id===id)).map(f=>
        `<a href="${esc(watchLink(f,p))}">↖ ${esc(f.title)} (${f.year})</a>`).join(' · ');
      html += `<section class="branch" id="path-${i}"><h2>${esc(name)}</h2><p>${esc(note)}</p>${links ? `<div class="roots">${links}</div>` : ''}
        <ol class="${independent ? 'standalone' : ''}">${group.map(f=>card(f,p,true)).join('')}</ol></section>`;
    }
    const jumps = paths.map(([name],i)=>found.some(f=>f.path===i) ? `<a href="#path-${i}">${esc(name)}</a>` : '').join('');
    html = '<nav class="jumps" aria-label="Direkt zum Ast">'+jumps+'</nav><div class="tree">'+html+'</div>';
  } else {
    let decade;
    for (const f of found) {
      const d = Math.floor(f.year/10)*10;
      if (d!==decade) html += `<li class="decade">${decade=d}er</li>`;
      html += card(f,p);
    }
    html = '<ol class="list">'+html+'</ol>';
  }
  $('results').innerHTML = found.length ? html : '<p class="empty">Kein Treffer. Versuche eine andere Reihe oder setze die Filter zurück.</p>';
}
function changeLine(step=0) {
  const line = $('line');
  line.selectedIndex = (line.selectedIndex + step + lines.length) % lines.length;
  if (view !== 'tree') view = line.value === 'Godzilla' ? 'main' : 'all';
  render();
}
$('left').onclick = () => changeLine(-1);
$('right').onclick = () => changeLine(1);
$('line').onchange = () => changeLine();
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{
  view=b.dataset.view;
  $('line').selectedIndex = view==='main' ? 1 : 0;
  render();
});
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{
  const key=b.dataset.f;
  active.has(key) ? active.delete(key) : active.add(key);
  render();
});
$('q').oninput = $('kaiju').onchange = () => {
  if (view==='main' && ($('q').value || $('kaiju').value)) {
    view='all';
    $('line').selectedIndex=0;
  }
  render();
};
$('reset').onclick = () => {
  active.clear();
  $('q').value = $('kaiju').value = '';
  $('line').selectedIndex = view==='main' ? 1 : 0;
  render();
};
render();
