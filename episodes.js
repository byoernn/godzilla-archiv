// One group per season, sorted by release order within a season.
function visibleEpisodes(f) {
  const tokens=$('q').value.trim().split(/\s+/).map(normalize);
  const family=normalize([f.title,f.year,aliases[f.id],paths[f.path][0],...(episodeCast[f.id]?[]:f.cast)].join(' '));
  return f.episodes.filter(ep=>{
    if (!formatMatches(ep,active)) return false;
    if ($('kaiju').value && !ep.cast.includes($('kaiju').value)) return false;
    const search=family+' '+normalize(episodeName(ep))+' '+normalize(ep.cast.join(' '));
    return tokens.every(t=>search.includes(t));
  });
}
function playbackLink(f,p) {
  const url = new URLSearchParams(watchLink(f,p).split('?')[1]);
  const s = choiceFor(f,active);
  if(s && active.size) {
    url.set('lang',s.lang);
    url.set('pic',s.pic);
  }
  return 'watch.html?'+url;
}
function seriesCard(f,p,map=false) {
  const episodes=visibleEpisodes(f);
  const playable=f.episodes.filter(e=>e.sources.length).length;
  const target=location.hash.match(/^#episode-([a-z0-9-]+)-(\d+)$/);
  const selected=target?.[1]===f.id ? Number(target[2]) : 0;
  const seasons=[...new Set(episodes.map(e=>e.season))];
  const rows=seasons.map(season=>{
    const batch=episodes.filter(e=>e.season===season);
    const list=batch.map(ep=>{
      const guest=episodeCast[f.id]?ep.cast.slice(f.id==='ultra-q'?0:1).join(' · '):'';
      const flags=ep.sources.length ? langTags(ep) : ['Quelle offen · Ecosia-Suche ↗'];
      if (ep.sources.length && needsSubtitles(ep)) flags.unshift('UT offen');
      if (isSeen(ep)) flags.unshift('✓ Gesehen');
      if (ep.sources.some(s=>s.pic==='color')) flags.push('Colorized');
      if (bestQuality(ep)) flags.push(bestQuality(ep));
      if (ep.sources[0]?.platform) flags.push(ep.sources[0].platform+(PLATFORMS[ep.sources[0].platform].embed?'':' ↗'));
      return `<a id="episode-${f.id}-${ep.ep}" class="episode${isSeen(ep)?' seen':''}" ${entryHref(ep,p)}>
        <b>${ep.code}</b><span>${esc(ep.title)}</span>
        ${guest?'<strong>'+esc(guest)+'</strong>':''}
        <small class="${ep.sources.length?'':'missing'}">${flags.join(' · ')}</small></a>`;
    }).join('');
    return seasons.length===1 ? list : `<details class="season" ${batch.some(e=>e.ep===selected)?'open':''}>
      <summary>Staffel ${season} · ${batch.length} Folgen</summary>${list}</details>`;
  }).join('');
  const color=map?'station origin track'+lane(f):'series-list';
  const extra=episodes.length===f.episodes.length?'':' · '+episodes.length+' Treffer';
  return `<details id="stop-${f.id}" class="series ${color}" ${selected?'open':''}>
    <summary><i aria-hidden="true"></i><small>${map?'':f.year+' · '}${esc(f.line)} · Serie</small>
    <strong>${esc(f.title)}</strong><span>${playable} / ${f.episodes.length} mit UT${extra}${seenCount(f)?' · ✓ '+seenCount(f)+' gesehen':''}</span></summary>
    <div class="episode-list"><p>${esc(paths[f.path][1])}${episodeCast[f.id]?'':' Kaiju sind für die gesamte Serie erfasst.'}</p>${rows}</div>
    </details>`;
}
