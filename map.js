// The shared axis is release year. Only ordered films of one route share a solid line.
const lanes = ['Tōhō · Mothra · Ultra','Godzilla','Gamera · MonsterVerse','Kong · Weitere'];
function lane(f) {
  if (paths[f.path][0]==='MonsterVerse' || ['Gamera','MonsterVerse'].includes(f.line)) return 2;
  if (f.line==='Godzilla') return 1;
  return ['Mothra','Tōhō','Ultra','Daimajin','Japan'].includes(f.line)?0:3;
}
function station(f,p) {
  if(f.episodes) return seriesCard(f,p,true);
  const [name,note,ids,independent] = paths[f.path];
  const order = ids.filter(id=>!alternatives.has(id));
  const idx = order.indexOf(f.id);
  const optional = alternatives.has(f.id);
  const intro = independent || order.length===1;
  const label = optional ? 'US-Umschnitt' : intro ? 'Einzeln' : idx===0 ? 'Einstieg' : (idx+1)+' / '+order.length;
  const href=f.sources.length||f.episodes||f.pluto ? playbackLink(f,p) : searchLink(f);
  const newTab=href===searchLink(f) ? ' target="_blank" rel="noopener"' : '';
  const source = !f.sources.length ? 'Quelle offen · Suche ↗' : f.sources.every(s=>s.external) ? (f.sources[0].platform ? f.sources[0].platform+' ↗' : 'MKV') : needsSubtitles(f) ? 'UT offen' : '';
  const context = {
    'amoeba':'Kamoebas · später in Tokyo S.O.S.',
    'return-of-godzilla-1984':'Weiter ab Godzilla (1954)',
    'godzilla-against-mechagodzilla-2002':'Weiter ab Godzilla (1954)',
    'tokyo-sos-2003':'Hintergrund · Mothra (1961)',
    'mothra-vs-godzilla-1964':'Mit Mothra (1961)',
    'godzilla-kotm-1956':'Variante von Godzilla (1954)',
    'godzilla-1985':'Variante von The Return of Godzilla (1984)'
  }[f.id];
  return `<a id="stop-${f.id}" class="station track${lane(f)}${isSeen(f)?' seen':''} ${optional?'alternate':idx===0||intro?'origin':''}"
    href="${esc(href)}"${newTab} title="${esc(note)}"><i aria-hidden="true"></i>
    <small>${f.kind==='Kurzfilm'?'Kurzfilm · ':''}${esc(name.split(' · Einzel')[0])} · ${label}</small>
    <strong>${isSeen(f)?'✓ ':''}${esc(f.title)}</strong>
    ${context ? '<span>'+esc(context)+'</span>' : ''}${source?'<em>'+source+'</em>':''}</a>`;
}
let observer;
function lineMap(found,p) {
  const years = [...new Set(found.map(f=>f.year))];
  const used = [...new Set(found.map(lane))].sort();
  const jumps = years.filter((y,i)=>!i || Math.floor(y/10)!==Math.floor(years[i-1]/10));
  const byYear = years.map(y=>{
    const row = found.filter(f=>f.year===y);
    return `<div class="period" id="year-${y}"><b>${y}</b>${used.map(l=>
      '<div class="stops">'+row.filter(f=>lane(f)===l).map(f=>station(f,p)).join('')+'</div>').join('')}</div>`;
  }).join('');
  return `<div class="mapbar">
    <select id="focusPath" aria-label="Handlungsstrang auswählen"><option value="">Alle Handlungsstränge</option>
    ${paths.map(([name],i)=>`<option value="${i}" ${p.get('path')===String(i)?'selected':''}>${esc(name)}</option>`).join('')}</select>
    <a class="infolink" href="info.html">Kategorien erklärt</a>
    <nav aria-label="Zum Jahrzehnt">${jumps.map(y=>`<a href="#year-${y}">${Math.floor(y/10)*10}er</a>`).join('')}</nav></div>
    ${p.has('path') ? '<p class="route">'+esc(paths[p.get('path')][1])+' <a href="'+esc(pathAnchor(paths[p.get('path')][0]))+'">Mehr dazu</a></p>':''}
    <div class="network" style="--columns:${used.length}">
    <div class="key"><b>Jahr</b>${used.map(l=>`<span class="track${l}">${lanes[l]}</span>`).join('')}</div>
    <svg aria-hidden="true"></svg>${byYear}</div>`;
}
function drawMap() {
  const box = document.querySelector('.network');
  if (!box) return;
  const bounds = box.getBoundingClientRect();
  const stops = new Map([...box.querySelectorAll('.station')].map(a=>{
    const r = a.querySelector('i').getBoundingClientRect();
    return [a.id.slice(5), [r.left-bounds.left+r.width/2,r.top-bounds.top+r.height/2]];
  }));
  let lines = '';
  function connect(a,b,extra=false) {
    if (!stops.has(a)||!stops.has(b)) return;
    const [x,y] = stops.get(a), [u,v] = stops.get(b);
    // Route the crossover through the gap above the destination year.
    const dest = document.getElementById('stop-'+b);
    const mid = dest.closest('.period').getBoundingClientRect().top - bounds.top;
    const d = extra && Math.abs(u-x) < 25
      ? `M${x} ${y} h-9 V${v} H${u}`
      : extra
      ? `M${x} ${y} V${mid-6} Q${x} ${mid} ${x+6} ${mid} H${u-6} Q${u} ${mid} ${u} ${mid+6} V${v}`
      : `M${x} ${y} L${u} ${v}`;
    lines += `<path class="track${lane(films.find(f=>f.id===a))} ${extra?'dotted':''}" d="${d}"/>`;
  }
  for(const [, ,ids,independent] of paths) {
    if(independent) continue;
    const order = ids.filter(id=>!alternatives.has(id));
    order.slice(1).forEach((id,i)=>connect(order[i],id));
  }
  connect('godzilla-vs-megalon-1973','zone',true);
  connect('godzilla-1998','gts',true);
  connect('mothra','mothra-vs-godzilla-1964',true);
  box.querySelector('svg').innerHTML = lines;
}
function mountMap() {
  observer?.disconnect();
  const box = document.querySelector('.network');
  if (!box) return;
  $('focusPath').onchange = e=>{
    selectedPath=e.target.value;
    $('line').selectedIndex=0;
    render();
    $('focusPath')?.focus({preventScroll:true});
  };
  observer = new ResizeObserver(drawMap);
  observer.observe(box);
  box.addEventListener('toggle',drawMap,true);
  drawMap();
}
