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
function platformUrl(s) {
  const base = {BitChute:'https://www.bitchute.com/video/', Dailymotion:'https://www.dailymotion.com/video/'}[s.platform]
    || 'https://www.bilibili.tv/en/video/';
  return base+s.videoId;
}
// Untertiteldateien liegen im Ordner subs, weil archive.org .srt ohne CORS ausliefert.
const subtitleFiles = {SPACEAMOEBAJapEngSub:'amoeba', gfest5:'fest5', 'gappa-the-triphibian-monsters-1967':'gappa'};
const defaultNotes = {sub:'Originalton · englische UT', dub:'Englische Synchronfassung', en:'Englisches Original',
  de:'Deutsche Synchronfassung', ja:'Japanisch ohne Untertitel'};
function sourcesFor(key) {
  if (bili[key]) return [{platform:'Bilibili',videoId:bili[key],external:true,
    lang:'sub',pic:'orig',tracks:[],note:'Japanisch · englische UT im Bild'}];
  return (archiveStreams[key] || []).map(([item,file,min,size,lang,pic,note,extra])=>{
    const sub = subtitleFiles[item];
    const tracks = sub ? [{lang:'eng',src:'subs/'+sub+'.eng.vtt'}] : [];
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
// Dailymotion erlaubt das Einbetten. Der Player läuft deshalb direkt auf der Seite.
function addDailymotion(id,videoId,lang,pic,note) {
  window.FILMS.find(f=>f.id===id).sources.push({platform:'Dailymotion',videoId,external:true,embed:true,lang,pic,tracks:[],note:'Dailymotion · '+note});
}
addDailymotion('jiger','x9769v4','ja','orig','Japanische Fassung · Untertitel ungeprüft');
function episodeName(ep) { return ep.code+' · '+ep.title; }
function formatMatches(f,filters) {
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
  if (alternatives.has(f.id)) return false;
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
