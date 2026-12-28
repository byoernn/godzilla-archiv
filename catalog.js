const $ = id => document.getElementById(id);
const lines = ['Alle Reihen','Godzilla','Mothra','Tōhō','Gamera','King Kong','MonsterVerse','Ultra','Daimajin','Pacific Rim','Vorläufer','Japan','International'];
const films = sortedFilms();
const params = new URLSearchParams(location.search);
let selectedPath = paths.some((_,i)=>String(i)===params.get('path')) ? params.get('path') : '';
const active = new Set((params.get('filters') || '').split(',').filter(Boolean));
const names = [...new Set(films.flatMap(f => f.cast))].sort((a,b) => a.localeCompare(b,'de'));
for (const name of names) $('kaiju').add(new Option(name,name));
for (const line of lines) $('line').add(new Option(line,line));
$('q').value = params.get('q') || '';
$('kaiju').value = names.includes(params.get('kaiju')) ? params.get('kaiju') : '';
$('kind').value = ['Serie','Film','Kurzfilm'].includes(params.get('kind')) ? params.get('kind') : '';
let view = ['all','tree'].includes(params.get('view')) ? params.get('view') : 'main';
$('line').value = view === 'main' ? 'Godzilla' : lines.includes(params.get('line')) ? params.get('line') : lines[0];

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]/gu,'');
}
function matches(f) {
  if (view==='tree' && selectedPath && String(f.path)!==selectedPath) return false;
  if ($('kind').value && f.kind!==$('kind').value) return false;
  if (view==='main' && !$('kind').value && f.kind!=='Film') return false;
  if (!f.episodes && !formatMatches(f,active)) return false;
  if (f.episodes && active.has('unseen') && seenCount(f)===f.episodes.length) return false;
  if ($('line').selectedIndex && f.line !== $('line').value &&
      !($('line').value === 'MonsterVerse' && paths[f.path]?.[0] === 'MonsterVerse')) return false;
  if ($('kaiju').value && !f.cast.includes($('kaiju').value)) return false;
  if(f.episodes) return visibleEpisodes(f).length>0;
  const text = normalize([f.title,f.title_ja,f.year,f.era,f.line,aliases[f.id],paths[f.path]?.[0],...f.cast].join(' '));
  return $('q').value.trim().split(/\s+/).every(t => text.includes(normalize(t)));
}
function badges(f) {
  const seen = isSeen(f) ? '<span class="b seen">✓ Gesehen</span>' : '';
  return seen + sourceBadges(f);
}
function sourceBadges(f) {
  const {langs,pics} = availability(f);
  if (!f.sources.length) return '<span class="b pending">Quelle offen</span>'+(f.pluto ? '<span class="b platform">Pluto TV ↗</span>' : '<span class="b platform">Ecosia-Suche ↗</span>');
  const labels = langTags(f).map(t=>[tagClass(t),t]);
  if (needsSubtitles(f)) labels.unshift(['pending','UT offen']);
  if (pics.has('color')) labels.push(['color','Colorized']);
  if (pics.has('bw')) labels.push(['bw','S/W']);
  const best = bestQuality(f);
  if (best) labels.push(['q',best]);
  for (const name of new Set(f.sources.map(s=>s.platform).filter(Boolean)))
    labels.push(['platform',name+(PLATFORMS[name].embed?'':' ↗')]);
  if (f.sources.some(s=>s.external && !s.platform)) labels.push(['pending','MKV extern']);
  if (f.pluto) labels.push(['platform','Pluto TV ↗']);
  return labels.map(([key,label])=>`<span class="b ${key}">${label}</span>`).join('');
}
function card(f,p) {
  if(f.episodes) return '<li>'+seriesCard(f,p)+'</li>';
  const thumb = filmThumb(f);
  const title = esc(f.title);
  const meta = [alternatives.has(f.id) ? 'Alternative US-Fassung' : '',paths[f.path]?.[0],f.title_ja].filter(Boolean).join(' · ');
  return `<li><a class="film${isSeen(f)?' seen':''}" ${entryHref(f,p)}>
    <div class="yr">${f.year}</div>
    ${thumb ? `<img class="th" alt="" loading="lazy" src="${esc(thumb)}">` : '<div class="th placeholder">怪獣</div>'}
    <div><h2>${title}</h2><div class="sub">${esc(meta)}</div>
    ${`<div class="cast">${esc(f.cast.join(' · '))}</div>`}</div>
    <div class="badges">${badges(f)}</div></a></li>`;
}
let firstRender=true;
function render() {
  const p = new URLSearchParams({view});
  if (view==='tree' && selectedPath) p.set('path',selectedPath);
  if ($('line').selectedIndex) p.set('line',$('line').value);
  if ($('kind').value) p.set('kind',$('kind').value);
  if ($('q').value) p.set('q',$('q').value);
  if ($('kaiju').value) p.set('kaiju',$('kaiju').value);
  if (active.size) p.set('filters',[...active].join(','));
  history.replaceState(null,'','?'+p+(firstRender?location.hash:''));
  firstRender=false;
  document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed', b.dataset.view===view));
  document.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',active.has(b.dataset.f)));
  const found = films.filter(matches);
  const seenTotal = films.filter(f=>!f.episodes && isSeen(f)).length;
  $('count').textContent = found.length+' von '+films.length+' Einträgen'+(seenTotal ? ' · '+seenTotal+(seenTotal===1?' Film':' Filme')+' gesehen' : '');
  $('guide').textContent = view === 'tree'
    ? 'Serien aufklappen, um Folgen zu wählen. Linien zeigen die Reihenfolge, gestrichelte Verbindungen sind optional. Warum welche Filme zusammengehören, steht unter „Kategorien erklärt“.'
    : 'Nach Ersterscheinung · JP, EN … = Originalton · EN-SUB = englische Untertitel · EN-DUB, DE-DUB = Synchronfassung · UT offen = Originalton mit Untertiteln fehlt · 720p = beste Bildqualität · ↗ = externer Webplayer · MKV = externer Player';
  let html = '';
  if (view === 'tree') {
    html = found.length ? lineMap(found,p) : '';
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
  mountMap();
}
function changeLine(step=0) {
  selectedPath='';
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
  if(view==='main') $('kind').value='';
  selectedPath='';
  $('line').selectedIndex = view==='main' ? 1 : 0;
  render();
});
// Nach dem Zurückgehen von der Anschauen-Seite die Gesehen-Markierungen neu lesen.
addEventListener('pageshow', e => { if (e.persisted) { seenCache = null; render(); } });
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{
  const key=b.dataset.f;
  active.has(key) ? active.delete(key) : active.add(key);
  render();
});
$('q').oninput = $('kind').onchange = $('kaiju').onchange = () => {
  if (view==='main' && ($('q').value || $('kaiju').value || $('kind').value)) {
    view='all';
    $('line').selectedIndex=0;
  }
  render();
};
$('reset').onclick = () => {
  active.clear();
  selectedPath='';
  $('q').value = $('kaiju').value = $('kind').value = '';
  $('line').selectedIndex = view==='main' ? 1 : 0;
  render();
};
render();

if (location.hash) {
  requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({block:'center'}));
}
