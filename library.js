// The series is one catalog entry. Playback always resolves to one episode.
const guests = {
  4:['Godzilla'], 5:['King Ghidorah'], 6:['King Ghidorah'], 11:['Godzilla','Gigan'],
  15:['Godzilla'], 21:['Godzilla'], 25:['Godzilla']
};
// Principal appearances only. Other shows use a series-wide cast index.
const episodeCast = {
  zone: n=>['Zone Fighter',...(guests[n]||[])],
  'ultra-q': n=>({1:['Gomess','Litra'],5:['Peguila'],13:['Garamon'],14:['Peguila'],
    15:['Kanegon'],16:['Garamon'],20:['Ragon']})[n] || [],
  ultraman: n=>['Ultraman',...(({2:['Baltan'],8:['Red King'],10:['Jirass'],16:['Baltan'],
    25:['Red King'],26:['Gomora'],27:['Gomora'],39:['Zetton']})[n]||[])],
  'g-rebirth': n=>['Gamera',...[['Gyaos'],['Jiger'],['Zigra'],['Guiron'],['Viras'],['S-Gyaos']][n-1]]
};
const bili = {
  'g-rebirth-1':'4788441976542720', 'g-rebirth-2':'4788442266868224',
  'g-rebirth-3':'4788442330961408', 'g-rebirth-5':'4788442446829056',
  'g-rebirth-6':'4788442499783168'
};
// Jede Plattform hat eine Seiten-Adresse und, wenn sie das Einbetten erlaubt, eine Player-Adresse.
const enc = encodeURIComponent;
const PLATFORMS = {
  Bilibili:{page:id=>'https://www.bilibili.tv/en/video/'+id},
  BitChute:{page:id=>'https://www.bitchute.com/video/'+id},
  Dailymotion:{page:id=>'https://www.dailymotion.com/video/'+id, embed:id=>'https://www.dailymotion.com/embed/video/'+id},
  Odysee:{page:id=>{const [n,c]=id.split(':');return 'https://odysee.com/'+enc(n)+':'+c;},
    embed:id=>{const [n,c]=id.split(':');return 'https://odysee.com/$/embed/'+enc(n)+'/'+c;}},
  PeerTube:{page:url=>url.replace('/videos/embed/','/w/'), embed:url=>url},
  Niconico:{page:id=>'https://www.nicovideo.jp/watch/'+id, embed:id=>'https://embed.nicovideo.jp/watch/'+id}
};
function platformUrl(s) { return PLATFORMS[s.platform].page(s.videoId); }
function platformEmbed(s) { return PLATFORMS[s.platform].embed(s.videoId); }
// Qualität nach der Bildgröße. Breitbild zählt nach der Breite, 1920x800 ist also 1080p.
function qualityLabel(s) {
  const w=s.width||0, h=s.height||0;
  if (!w) return '';
  if (w>=3000||h>=1600) return '4K';
  if (w>=1800||h>=1000) return '1080p';
  if (w>=1200||h>=700) return '720p';
  if (w>=700||h>=470) return '480p';
  if (h>=340) return '360p';
  return '240p';
}
function bestQuality(f) {
  const order=['240p','360p','480p','720p','1080p','4K'];
  return f.sources.map(qualityLabel).filter(Boolean).sort((a,b)=>order.indexOf(b)-order.indexOf(a))[0] || '';
}
// Untertiteldateien liegen im Ordner subs, weil archive.org .srt ohne CORS ausliefert.
const subtitleFiles = {SPACEAMOEBAJapEngSub:'amoeba', gfest5:'fest5', 'gappa-the-triphibian-monsters-1967':'gappa',
  'battle-in-outer-space-original-japanese-cut':'bios-dvd', 'battle.-in.-outer.-space.-1959.4-k.-upgrayedd':'bios-4k', 'godzilla-vs.-megalon_202311':'mega23',
  orochi_202209:'orochi',
  // Sammlungen mit mehreren Filmen: Schlüssel ist Item|Datei.
  'fest-godzilla-5-all-monsters-showdown-2024|Fest Godzilla - Godzilla Appears at Godzilla Fest (2020).ia.mp4':'fest1',
  'fest-godzilla-5-all-monsters-showdown-2024|Fest Godzilla 3 - Gigan Attacks (2022).ia.mp4':'fest3',
  'fest-godzilla-5-all-monsters-showdown-2024|Fest Godzilla 4 - Operation Jet Jaguar (2023).ia.mp4':'fest4',
  'fest-godzillaii-tokyo-vanishing-full':'tokyo26',
  'the.-host.-2006.-korean.-1080p.-blu-ray.x-265-vxt':'host',
  'daimajin-gyakushu-ldrip-ps-h-264-pcm':'wrath',
  'gamera-the-giant-monster_202411|Gamera.Super.Monster.1980.1080p.BluRay.x264.AAC-WORLD.mp4':'super'};
// Untertitel, die es zusätzlich auf Deutsch gibt (subs/NAME.deu.vtt).
const germanSubtitles = new Set(['orochi','fest1','fest3','fest4','tokyo26','host','wrath','super']);
// Filme ohne gesprochenen Text brauchen keine Untertitel.
const noDialogue = new Set(['fest2']);
const defaultNotes = {sub:'Originalton · englische UT', dub:'Englische Synchronfassung', en:'Englisches Original',
  de:'Deutsche Synchronfassung', ja:'Japanisch ohne Untertitel'};
function sourcesFor(key) {
  if (bili[key]) return [{platform:'Bilibili',videoId:bili[key],external:true,
    lang:'sub',pic:'orig',tracks:[],note:'Japanisch · englische UT im Bild'}];
  return (archiveStreams[key] || []).map(([item,file,min,size,lang,pic,note,extra])=>{
    const sub = subtitleFiles[item+'|'+file] || subtitleFiles[item];
    const tracks = sub ? [{lang:'eng',src:'subs/'+sub+'.eng.vtt'}] : [];
    if (germanSubtitles.has(sub)) tracks.push({lang:'deu',src:'subs/'+sub+'.deu.vtt'});
    return {item,file,min,size,lang,pic,tracks,stream:file,...extra,
      note:note || defaultNotes[lang] || ''};
  });
}
function register([id,year,title,line,cast,counts],kind) {
  const f = {id,year,title,line,cast:cast.split(', '),kind,title_ja:kind,era:line,sources:sourcesFor(id)};
  if (counts) {
    let n=0;
    f.episodes=counts.flatMap((count,s)=>Array.from({length:count},(_,index)=>{
      const name=episodeNames[id][n++];
      const code='S'+String(s+1).padStart(2,'0')+'E'+String(index+1).padStart(2,'0');
      return {id,ep:n,season:s+1,code,title:name,cast:episodeCast[id]?.(n) || f.cast,
        sources:sourcesFor(id+'-'+n)};
    }));
  }
  window.FILMS.push(f);
}
features.forEach(row=>register(row,'Film'));
shorts.forEach(([id,year,title,cast])=>register([id,year,title,'Godzilla',cast],'Kurzfilm'));
shows.forEach(row=>register(row,'Serie'));
// Ältere Einträge aus films.js und extra.js bekommen zusätzliche Fassungen angehängt.
const registered = new Set([...features,...shorts,...shows].map(row=>row[0]));
for (const f of window.FILMS) if (!registered.has(f.id)) f.sources.push(...sourcesFor(f.id));
// Keep the platform's public player URL stable when media hosts change.
function addBitChute(id,videoId,pic='orig',lang='sub',note='Japanisch · englische UT im Bild') {
  const film=window.FILMS.find(f=>f.id===id);
  film.sources.push({platform:'BitChute',videoId,external:true,lang,pic,tracks:[],note:'BitChute · '+note});
}
addBitChute('shin-ultra','xVXXEp1WqlDo');
addBitChute('godzilla-1954','VdiqTDOjYbRN','color');
addBitChute('gamera','t8BK8JRC5CNQ','orig','dub','Gammera the Invincible · englischer US-Umschnitt');
// Plattformen mit Einbettung laufen direkt auf der Seite. Die Einträge stehen in plattformen.js.
function addPlatform(id,platform,videoId,lang,pic,note,width,height) {
  const film=window.FILMS.find(f=>f.id===id);
  if (!film) throw new Error('Unbekannter Eintrag '+id);
  film.sources.push({platform,videoId,external:true,embed:!!PLATFORMS[platform].embed,lang,pic,tracks:[],
    width,height,note:platform+(note?' · '+note:'')});
}
// Ohne Quelle führt der Eintrag zu einer Websuche in einem neuen Tab.
function searchQuery(f) {
  const series = f.ep && window.FILMS.find(s=>s.id===f.id && s.episodes);
  const title = f.title.replace(/\s*\(gesperrt\)/,'');
  return series ? `${series.title} ${title}` : `${title} ${f.year}`;
}
function searchLink(f) { return 'https://www.ecosia.org/search?q='+encodeURIComponent(searchQuery(f)+' stream'); }
// YouTube ohne API-Schlüssel: Die Suche öffnet sich in einem neuen Tab.
function youtubeLink(f) { return 'https://www.youtube.com/results?search_query='+encodeURIComponent(searchQuery(f)); }
// Link-Attribute für Liste, Karte und Folgen.
function entryHref(f,p) {
  if (f.sources.length || f.episodes || f.pluto) return `href="${esc(playbackLink(f,p))}"`;
  return `href="${esc(searchLink(f))}" target="_blank" rel="noopener" title="Bei Ecosia suchen"`;
}
function episodeName(ep) { return ep.code+' · '+ep.title; }
// Gesehen-Markierung. Sie liegt nur im Browser dieses Geräts (localStorage), es gibt kein Konto.
const SEEN_KEY = 'kaiju-archiv-gesehen';
let seenCache = null;
function seenSet() {
  if (!seenCache) {
    try { seenCache = new Set(JSON.parse(localStorage.getItem(SEEN_KEY) || '[]')); }
    catch { seenCache = new Set(); }
  }
  return seenCache;
}
function seenKey(f) { return f.ep ? f.id+'#'+f.ep : f.id; }
function isSeen(f) { return seenSet().has(seenKey(f)); }
function setSeen(f,on) {
  const s = seenSet();
  on ? s.add(seenKey(f)) : s.delete(seenKey(f));
  try { localStorage.setItem(SEEN_KEY, JSON.stringify([...s])); } catch {}
}
function seenCount(f) { return f.episodes ? f.episodes.filter(isSeen).length : (isSeen(f) ? 1 : 0); }
if (typeof addEventListener === 'function') addEventListener('storage', e => { if (e.key === SEEN_KEY) seenCache = null; });
function formatMatches(f,all) {
  if (all.has('unseen') && isSeen(f)) return false;
  const filters = new Set([...all].filter(k=>k!=='unseen'));
  const sources=f.sources.filter(s=>(!filters.has('play') || !s.external) && (!filters.has('color') || s.pic==='color'));
  if (!sources.length && filters.size) return false;
  return ['sub','de','dub'].every(k=>!filters.has(k)||sources.some(s=>s.lang===k));
}
function choiceFor(f,filters) {
  const prefs=['sub','de','dub'].filter(k=>filters.has(k));
  return f.sources.find(s=>(!prefs.length||prefs.includes(s.lang)) && (!filters.has('color')||s.pic==='color') && (!filters.has('play')||!s.external));
}
// Mindestanforderung: Originalton mit Untertiteln. Englische Originale und Stummfilme erfüllen sie ohne UT.
function needsSubtitles(f) {
  if (alternatives.has(f.id) || noDialogue.has(f.id)) return false;
  return !f.sources.some(s=>['sub','en','silent'].includes(s.lang));
}
// Kurze Tags: Originalton, Untertitel, Synchronfassung, zum Beispiel JP · EN-SUB · DE-DUB.
const originalLanguage = {pulgasari:'KO', yongary:'KO', host:'KO', peking:'ZH', troll:'NO'};
function audioCode(f) {
  return originalLanguage[f.id] || (f.sources.some(s=>s.lang==='en') ? 'EN' : 'JP');
}
function sourceTags(s,f) {
  const code=audioCode(f);
  return {sub:[code,'EN-SUB',...(/deutsche UT/.test(s.note||'')?['DE-SUB']:[])], en:['EN'], dub:['EN-DUB'],
    de:['DE-DUB'], ja:[code], silent:['STUMM']}[s.lang] || [];
}
function langTags(f) {
  const all=new Set(f.sources.flatMap(s=>sourceTags(s,f)));
  const rank=t=>t.endsWith('-DUB')?2:t.endsWith('-SUB')?1:0;
  return [...all].sort((a,b)=>rank(a)-rank(b));
}
function langLabel(lang,f) {
  const s=f.sources.find(x=>x.lang===lang);
  return s ? sourceTags(s,f).join(' · ') : lang;
}
function tagClass(tag) {
  return tag==='DE-DUB'?'de':tag.endsWith('-DUB')?'dub':tag.endsWith('-SUB')?'sub':tag==='STUMM'?'ja':'en';
}
