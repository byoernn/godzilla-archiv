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
  const base = s.platform==='BitChute' ? 'https://www.bitchute.com/video/' : 'https://www.bilibili.tv/en/video/';
  return base+s.videoId;
}
function sourcesFor(key) {
  if (bili[key]) return [{platform:'Bilibili',videoId:bili[key],external:true,
    lang:'sub',pic:'orig',tracks:[],note:'Japanisch · englische UT im Bild'}];
  return (archiveStreams[key] || []).map(([item,file,min,size,lang,pic,note])=>{
    const sub = item==='SPACEAMOEBAJapEngSub' ? 'amoeba' : item==='gfest5' ? 'fest5' : '';
    const tracks = sub ? [{lang:'eng',src:'subs/'+sub+'.eng.vtt'}] : [];
    return {item,file,min,size,lang,pic,tracks,stream:file,
      note:note || (lang==='sub' ? 'Japanisch · englische UT' : 'Englische Synchronfassung')};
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
// Keep the platform's public player URL stable when media hosts change.
function addBitChute(id,videoId,pic='orig',lang='sub',note='Japanisch · englische UT im Bild') {
  const film=window.FILMS.find(f=>f.id===id);
  film.sources.push({platform:'BitChute',videoId,external:true,lang,pic,tracks:[],note:'BitChute · '+note});
}
addBitChute('shin-ultra','xVXXEp1WqlDo');
addBitChute('godzilla-1954','VdiqTDOjYbRN','color');
addBitChute('gamera','t8BK8JRC5CNQ','orig','dub','Gammera the Invincible · englischer US-Umschnitt');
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
