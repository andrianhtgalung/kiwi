/* Gelombang — logika aplikasi */
/* ============ icons ============ */
const I={
  home:'<path d="M3.5 10.5 12 3.5l8.5 7V20a1 1 0 0 1-1 1H15v-6H9v6H4.5a1 1 0 0 1-1-1z"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  library:'<path d="M5 4v16M10 4v16M14.5 4.5l5 15"/>',
  heart:'<path d="M12 20s-7.2-4.4-9.3-9A5 5 0 0 1 12 6.3 5 5 0 0 1 21.3 11c-2.1 4.6-9.3 9-9.3 9z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  play:'<path class="f" d="M8 5.2v13.6c0 .8.9 1.3 1.5.8l10.3-6.8a1 1 0 0 0 0-1.6L9.5 4.4C8.9 3.9 8 4.4 8 5.2z"/>',
  pause:'<rect class="f" x="6" y="4.5" width="4" height="15" rx="1"/><rect class="f" x="14" y="4.5" width="4" height="15" rx="1"/>',
  next:'<path class="f" d="M5 6.2v11.6c0 .8.9 1.2 1.5.7l8-5.8a.9.9 0 0 0 0-1.4l-8-5.8C5.9 5 5 5.4 5 6.2z"/><rect class="f" x="16.5" y="5" width="2.6" height="14" rx="1"/>',
  prev:'<path class="f" d="M19 6.2v11.6c0 .8-.9 1.2-1.5.7l-8-5.8a.9.9 0 0 1 0-1.4l8-5.8c.6-.5 1.5-.1 1.5.7z"/><rect class="f" x="4.9" y="5" width="2.6" height="14" rx="1"/>',
  shuffle:'<path d="M3 7h3.2c2 0 3.3 1 4.3 2.7l2.8 4.8c1 1.6 2.2 2.5 4.2 2.5H21M3 17h3.2c1.5 0 2.5-.5 3.3-1.4M14.4 8.3C15.2 7.5 16.2 7 17.5 7H21M18.2 4 21 7l-2.8 3M18.2 14l2.8 3-2.8 3"/>',
  repeat:'<path d="M4 11.5V10a3.5 3.5 0 0 1 3.5-3.5H20M17 3.5l3 3-3 3M20 12.5V14a3.5 3.5 0 0 1-3.5 3.5H4M7 20.5l-3-3 3-3"/>',
  queue:'<path d="M3 6h13M3 11h13M3 16h8"/><path class="f" d="M15 13.5v7l5.5-3.5z"/>',
  vol:'<path d="M4 9.5v5h3.5l5 4v-13l-5 4z"/><path d="M16 9a4.2 4.2 0 0 1 0 6M18.6 6.5a8 8 0 0 1 0 11"/>',
  mute:'<path d="M4 9.5v5h3.5l5 4v-13l-5 4z"/><path d="m16.5 9.5 5 5M21.5 9.5l-5 5"/>',
  more:'<circle class="f" cx="5" cy="12" r="1.7"/><circle class="f" cx="12" cy="12" r="1.7"/><circle class="f" cx="19" cy="12" r="1.7"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  upload:'<path d="M12 15.5V4M7.5 8.5 12 4l4.5 4.5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>',
  panel:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M14.5 4v16"/>',
  close:'<path d="M6 6l12 12M18 6 6 18"/>',
  back:'<path d="m14.5 5-7 7 7 7"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  wave:'<path d="M3 12c2-5 4-5 6 0s4 5 6 0 4-5 6 0"/>',
  user:'<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
  disc:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.2"/>',
  next2:'<path d="M5 12h12M13 7l5 5-5 5"/>',
  chat:'<path d="M4 5.5h16a1 1 0 0 1 1 1V16a1 1 0 0 1-1 1h-9.5L6 20.5V17H4a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1z"/>',
  logout:'<path d="M14 4h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-5M10 8l-4 4 4 4M6 12h10"/>',
  send:'<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z"/>'
};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

/* ============ utils ============ */
const $=(s,el=document)=>el.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const fmtLong=s=>{const m=Math.round(s/60);return m>=60?`${Math.floor(m/60)} j ${m%60} mnt`:`${m} mnt`};
function hash(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let s=seed>>>0||1;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}
const fr=(a,b,c)=>{const x=Math.sin((a%10007)*12.9898+b*78.233+c*37.719)*43758.5453;return x-Math.floor(x)};

/* ============ music catalogue ============ */
const SCALES={major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],dorian:[0,2,3,5,7,9,10],lydian:[0,2,4,6,7,9,11]};
const MODE_ID={major:'mayor',minor:'minor',dorian:'dorian',lydian:'lydian'};
const NOTE=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
const GENRES={
  'Lo-fi':    {k:'lofi', bpm:[72,86],  len:[130,160],scales:['major','dorian'],progs:[[1,4,0,5],[3,2,1,0],[0,5,1,4]],cb:1,hue:28, style:0,blurb:'Hangat, santai, cocok buat belajar'},
  'Synthwave':{k:'synth',bpm:[96,110], len:[150,180],scales:['minor'],progs:[[0,5,2,6],[0,6,5,6],[5,6,0,0]],cb:1,hue:305,style:2,blurb:'Lampu neon dan jalan malam'},
  'Pop':      {k:'pop',  bpm:[98,112], len:[150,180],scales:['major'],progs:[[0,4,5,3],[5,3,0,4],[0,5,3,4]],cb:1,hue:345,style:5,blurb:'Melodi yang gampang nempel'},
  'Ambient':  {k:'amb',  bpm:[60,70],  len:[160,190],scales:['major','lydian'],progs:[[0,3],[0,5,3,4],[3,0]],cb:2,hue:175,style:1,blurb:'Ruang tenang tanpa ketukan'},
  'House':    {k:'house',bpm:[120,124],len:[160,190],scales:['minor','dorian'],progs:[[0,6,5,6],[0,3,0,4],[0,5,6,4]],cb:1,hue:215,style:3,blurb:'Empat ketukan, lantai dansa'},
  'Chiptune': {k:'chip', bpm:[132,148],len:[110,140],scales:['major'],progs:[[0,5,3,4],[0,3,4,4],[5,3,0,4]],cb:1,hue:95, style:4,blurb:'Suara konsol 8-bit'}
};
const CATALOG=[
  ['Senja Lima','Jalan Pulang','Lo-fi',['Hujan di Kaca','Kopi Jam Dua','Jalan Pulang','Kamar Sebelah']],
  ['Ombak Biru','Garis Pantai','Synthwave',['Neon Pelabuhan','Lampu Jembatan','Kecepatan Malam']],
  ['Rara Kirana','Bunga Tidur','Pop',['Bunga Tidur','Satu Langkah','Surat Kecil']],
  ['Kabut Pagi','Hutan Diam','Ambient',['Embun','Hutan Diam','Danau Pukul Lima']],
  ['Disko Pasar','Lantai Dansa','House',['Lantai Dansa','Tengah Malam Tepat','Getar']],
  ['Piksel 8','Level Satu','Chiptune',['Level Satu','Bos Terakhir','Simpan Permainan']]
];
const TRACKS=[];const BY=new Map();
CATALOG.forEach(([artist,album,genre,titles])=>{
  const G=GENRES[genre];const ah=(G.hue+(hash(album)%30)-15+360)%360;
  titles.forEach(title=>{
    const seed=hash(title+artist);const r=rng(seed);
    const bpm=G.bpm[0]+Math.floor(r()*(G.bpm[1]-G.bpm[0]+1));
    const base=45+Math.floor(r()*8);
    const scaleName=G.scales[Math.floor(r()*G.scales.length)];
    const prog=G.progs[Math.floor(r()*G.progs.length)];
    const target=G.len[0]+r()*(G.len[1]-G.len[0]);
    const bars=Math.max(16,Math.round(target*bpm/240/4)*4);
    const t={id:'t'+(TRACKS.length+1),title,artist,album,genre,G,seed,bpm,base,scaleName,scale:SCALES[scaleName],prog,cb:G.cb,bars,steps:bars*16,dur:bars*240/bpm,hue:ah,style:G.style};
    TRACKS.push(t);BY.set(t.id,t);
  });
});
let LOCAL=[];
const get=id=>BY.get(id);
const ALBUMS=[...new Set(TRACKS.map(t=>t.album))].map(n=>{const ts=TRACKS.filter(t=>t.album===n);return{name:n,artist:ts[0].artist,genre:ts[0].genre,hue:ts[0].hue,style:ts[0].style,ids:ts.map(t=>t.id)}});
const ARTISTS=[...new Set(TRACKS.map(t=>t.artist))].map(n=>{const ts=TRACKS.filter(t=>t.artist===n);return{name:n,genre:ts[0].genre,hue:ts[0].hue,style:ts[0].style,ids:ts.map(t=>t.id)}});

/* ============ cover art (generated) ============ */
const COV=new Map();
function paint(x,key,hue,style,S){
  const R=rng(hash(key));
  const g=x.createLinearGradient(0,0,S,S);
  g.addColorStop(0,`hsl(${hue} 55% 17%)`);g.addColorStop(1,`hsl(${(hue+40)%360} 65% 46%)`);
  x.fillStyle=g;x.fillRect(0,0,S,S);
  if(style===0){const cx=S*(.25+R()*.5),cy=S*(.25+R()*.5);
    for(let i=0;i<14;i++){x.strokeStyle=`hsla(${hue+20},80%,82%,${.05+.05*(i%3)})`;x.lineWidth=S*.02;x.beginPath();x.arc(cx,cy,S*.07+i*S*.065,0,7);x.stroke()}
    x.fillStyle=`hsl(${hue+25} 92% 76%)`;x.beginPath();x.arc(cx,cy,S*.08,0,7);x.fill();
  }else if(style===1){for(let i=0;i<16;i++){const y0=S*(.12+i*.052),a=S*.025*(1+R()*1.4),f=1.5+R()*2.5,ph=R()*6;
      x.strokeStyle=`hsla(${hue+i*5},70%,86%,${.12+.02*i})`;x.lineWidth=S*.008+1;x.beginPath();
      for(let px=0;px<=S;px+=S/60){const y=y0+Math.sin(px/S*f*6.28+ph)*a;px?x.lineTo(px,y):x.moveTo(px,y)}x.stroke()}
  }else if(style===2){const hz=S*.66,cx=S*(.4+R()*.2),r=S*.27;
    const sg=x.createLinearGradient(0,hz-r,0,hz);sg.addColorStop(0,'hsl(46 96% 66%)');sg.addColorStop(1,'hsl(332 86% 60%)');
    x.fillStyle=sg;x.beginPath();x.arc(cx,hz-S*.02,r,Math.PI,0);x.fill();
    x.fillStyle=`hsl(${hue} 60% 14%)`;for(let i=0;i<6;i++){const y=hz-S*.15+i*S*.026;x.fillRect(0,y,S,2+i*1.6)}
    x.fillRect(0,hz-S*.02,S,S);x.strokeStyle=`hsla(${hue+20},90%,66%,.75)`;x.lineWidth=1.5;
    for(let i=-8;i<=8;i++){x.beginPath();x.moveTo(cx,hz);x.lineTo(cx+i*S*.16,S);x.stroke()}
    for(let i=1;i<8;i++){const y=hz+Math.pow(i/7,2)*(S-hz);x.beginPath();x.moveTo(0,y);x.lineTo(S,y);x.stroke()}
  }else if(style===3){const n=7,ph=R()*6;for(let i=0;i<n;i++)for(let j=0;j<n;j++){
      const v=(Math.sin(i*.9+ph)+Math.cos(j*.8+ph*.5))*.25+.5;x.fillStyle=`hsla(${hue+60},85%,76%,${.35+.6*v})`;
      x.beginPath();x.arc((i+.5)*S/n,(j+.5)*S/n,S/n*.44*(.2+.8*v),0,7);x.fill()}
  }else if(style===4){const n=8,c=S*.62/n,ox=S*.19,oy=S*.19;x.fillStyle=`hsl(${hue+40} 90% 72%)`;
    for(let j=0;j<n;j++)for(let i=0;i<n/2;i++)if(R()>.5){x.fillRect(ox+i*c,oy+j*c,c,c);x.fillRect(ox+(n-1-i)*c,oy+j*c,c,c)}
    x.fillStyle='rgba(0,0,0,.18)';for(let y=0;y<S;y+=4)x.fillRect(0,y,S,1);
  }else{x.globalCompositeOperation='screen';for(let i=0;i<6;i++){x.fillStyle=`hsla(${hue+R()*140-70},85%,62%,.55)`;x.beginPath();x.arc(S*R(),S*R(),S*(.14+R()*.26),0,7);x.fill()}x.globalCompositeOperation='source-over'}
}
function cover(key,hue,style){
  if(COV.has(key))return COV.get(key);
  const c=document.createElement('canvas');c.width=c.height=300;paint(c.getContext('2d'),key,hue,style,300);
  const u=c.toDataURL('image/jpeg',.86);COV.set(key,u);return u;
}
function mosaic(key,tracks){
  if(COV.has(key))return COV.get(key);
  const c=document.createElement('canvas');c.width=c.height=300;const x=c.getContext('2d');
  tracks.slice(0,4).forEach((t,i)=>{x.save();x.translate((i%2)*150,Math.floor(i/2)*150);paint(x,t.local?'u:'+t.id:'al:'+t.album,t.hue,t.style,150);x.restore()});
  const u=c.toDataURL('image/jpeg',.86);COV.set(key,u);return u;
}
const tCover=t=>t.local?cover('u:'+t.id,t.hue,1):cover('al:'+t.album,t.hue,t.style);
const alCover=a=>cover('al:'+a.name,a.hue,a.style);
const arCover=a=>cover('ar:'+a.name,(a.hue+180)%360,a.style);
function plCover(p){const ts=p.tracks.map(get).filter(Boolean);
  if(ts.length>=4)return mosaic('pl:'+p.id+':'+p.tracks.slice(0,4).join(),ts);
  if(ts.length)return tCover(ts[0]);return cover('ple:'+p.id,hash(p.id)%360,1)}

/* ============ audio engine ============ */
let AC=null,MASTER,ANALYSER,NOISE;
function ensureCtx(){
  if(!AC){
    AC=new (window.AudioContext||window.webkitAudioContext)();
    MASTER=AC.createGain();const comp=AC.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;
    ANALYSER=AC.createAnalyser();ANALYSER.fftSize=128;ANALYSER.smoothingTimeConstant=.78;
    MASTER.connect(comp);comp.connect(ANALYSER);ANALYSER.connect(AC.destination);
    NOISE=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    applyVolume();
  }
  if(AC.state==='suspended')AC.resume();
}
const mtof=m=>440*Math.pow(2,(m-69)/12);
function tone(bus,t,m,len,o={}){
  const a=Math.min(o.a??.008,len*.4),vol=o.vol??.1;
  const osc=AC.createOscillator();osc.type=o.type||'sine';osc.frequency.value=mtof(m);if(o.detune)osc.detune.value=o.detune;
  const g=AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+a);
  if(o.sus)g.gain.setValueAtTime(vol,t+Math.max(a,len*.7));
  g.gain.exponentialRampToValueAtTime(.0001,t+len);
  let n=osc;if(o.cut){const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=o.cut;f.Q.value=o.q||.7;osc.connect(f);n=f}
  n.connect(g);g.connect(bus);osc.start(t);osc.stop(t+len+.05);
}
function kick(bus,t,v){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(44,t+.13);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.38);o.connect(g);g.connect(bus);o.start(t);o.stop(t+.42)}
function noiseHit(bus,t,v,dur,type,freq){const s=AC.createBufferSource();s.buffer=NOISE;const f=AC.createBiquadFilter();f.type=type;f.frequency.value=freq;
  const g=AC.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(bus);s.start(t,Math.random()*1.5,dur+.03)}
const snare=(bus,t,v,len=1)=>{noiseHit(bus,t,v,.16*len,'highpass',1300);tone(bus,t,54,.09,{type:'triangle',vol:v*.6})};
const hat=(bus,t,v,open)=>noiseHit(bus,t,v,open?.2:.035,'highpass',7500);
const crackle=(bus,t,v)=>noiseHit(bus,t,v,.008,'bandpass',2600);
const dm=(T,deg,oct)=>T.base+12*oct+T.scale[((deg%7)+7)%7]+12*Math.floor(deg/7);
const chordN=(T,deg,n,oct)=>[0,2,4,6].slice(0,n).map(k=>dm(T,deg+k,oct));
const MEL=[0,2,4,7,1,4,5,-1,2,3];
const mel=(T,chord,r,oct)=>dm(T,chord+MEL[Math.floor(r*MEL.length)],oct);

const GEN={
  lofi(T,c){const{s,sec,chord,amp:A,bus,sd,rnd,bar}=c;const t=c.t+(s%2?sd*.2:0);
    if(s===0)chordN(T,chord,4,1).forEach(m=>tone(bus,t,m,sd*15.6,{type:'triangle',vol:.032*A,a:.08,sus:true,cut:1300}));
    if(s===0||s===10)tone(bus,t,dm(T,chord,0),sd*(s?5:8),{vol:.17*A,a:.01});
    if(sec===1||sec===3){if(s===0||s===10||(s===7&&rnd(1)>.55))kick(bus,t,.5*A);if(s===4||s===12)snare(bus,t,.15*A,1)}
    if(sec!==0&&s%2===0&&rnd(2)>.15)hat(bus,t,(s%4?.03:.05)*A);
    if((sec===1||(sec===2&&bar%2))&&s%2===0&&rnd(3)>.6)tone(bus,t,mel(T,chord,rnd(4),2),sd*3,{vol:.07*A,cut:3000});
    if(rnd(5)>.72)crackle(bus,c.t,.02);
  },
  synth(T,c){const{t,s,sec,chord,amp:A,bus,sd,rnd}=c;
    if(s%2===0)tone(bus,t,dm(T,chord,0)+(s%4===2&&rnd(1)>.5?12:0),sd*1.7,{type:'sawtooth',vol:.05*A,cut:sec===1?1000:650});
    if(s===0)chordN(T,chord,3,1).forEach(m=>{tone(bus,t,m,sd*16,{type:'sawtooth',vol:.016*A,a:.3,sus:true,cut:1700,detune:-9});tone(bus,t,m,sd*16,{type:'sawtooth',vol:.016*A,a:.3,sus:true,cut:1700,detune:9})});
    if(sec===1||sec===3){if(s===0||s===8)kick(bus,t,.6*A);if(s===4||s===12)snare(bus,t,.26*A,1.7)}
    if(sec!==0&&s%2===0)hat(bus,t,.035*A);
    if(sec===1&&s%2===0&&rnd(3)>.35)tone(bus,t,mel(T,chord,rnd(4),2),sd*2.5,{type:'square',vol:.028*A,cut:2600});
    if(sec===2&&s%2===0){const ch=chordN(T,chord,3,2);tone(bus,t,ch[(s/2)%3],sd*3,{type:'triangle',vol:.05*A})}
  },
  pop(T,c){const{t,s,sec,chord,amp:A,bus,sd,rnd}=c;
    if(s===0||s===6||s===10)chordN(T,chord,3,1).forEach(m=>tone(bus,t,m,sd*5,{type:'triangle',vol:.04*A,cut:2400}));
    if([0,6,8,14].includes(s))tone(bus,t,dm(T,chord,0),sd*2,{type:'triangle',vol:.16*A});
    if(sec===1||sec===3){if(s===0||s===6||s===8)kick(bus,t,.55*A);if(s===4||s===12)snare(bus,t,.2*A,1.2);if(s%2===0)hat(bus,t,.03*A)}
    if(sec===2&&(s===4||s===12))snare(bus,t,.08*A,.6);
    if((sec===1||sec===2)&&s%2===0&&rnd(3)>.42){const m=mel(T,chord,rnd(4),2);tone(bus,t,m,sd*2.6,{type:'triangle',vol:.055*A});tone(bus,t,m+12,sd*2,{vol:.015*A})}
  },
  amb(T,c){const{t,s,sec,chord,amp:A,bus,sd,rnd,bar}=c;
    if(s===0&&bar%2===0)chordN(T,chord,4,1).forEach(m=>{tone(bus,t,m,sd*32,{vol:.03*A,a:1.4,sus:true});tone(bus,t,m+12,sd*32,{type:'triangle',vol:.008*A,a:2,sus:true,cut:1800})});
    if(s===0&&bar%4===0)tone(bus,t,dm(T,0,0),sd*64,{vol:.06*A,a:2,sus:true});
    if(rnd(1)>(sec===1?.86:.93)){const m=mel(T,chord,rnd(2),3);tone(bus,t,m,2.6,{vol:.032*A,a:.005});tone(bus,t,m+19,1.2,{vol:.006*A})}
  },
  house(T,c){const{t,s,sec,chord,amp:A,bus,sd,rnd,bar}=c;
    if(sec!==2&&s%4===0&&(sec!==0||bar>=2))kick(bus,t,.62*A);
    if(sec===1&&(s===4||s===12))snare(bus,t,.15*A,.8);
    if(sec!==0&&s%4===2)hat(bus,t,.06*A,true);
    if(s%2===1)hat(bus,t,.018*A);
    if(sec!==0&&s%4===2)tone(bus,t,dm(T,chord,0),sd*1.6,{type:'sawtooth',vol:.08*A,cut:520,q:3});
    if(sec!==0&&[3,6,10,13].includes(s)&&rnd(s)>.35)chordN(T,chord,3,1).forEach(m=>tone(bus,t,m,sd*1.3,{type:'square',vol:.022*A,cut:1900}));
    if(sec===2&&s===0)chordN(T,chord,4,1).forEach(m=>tone(bus,t,m,sd*16,{type:'sawtooth',vol:.016*A,a:.5,sus:true,cut:1200}));
  },
  chip(T,c){const{t,s,sec,chord,amp:A,bus,sd,rnd}=c;
    if(s%2===0)tone(bus,t,dm(T,chord,s%4===0?0:4,0),sd*1.6,{type:'triangle',vol:.15*A});
    if(sec===1&&rnd(3)>.4)tone(bus,t,mel(T,chord,rnd(4),2),sd*1.8,{type:'square',vol:.024*A});
    if(sec!==1){const ch=chordN(T,chord,3,2);tone(bus,t,ch[s%3],sd*.9,{type:'square',vol:.014*A})}
    if(sec===1||sec===3){if(s%8===0)kick(bus,t,.45*A);if(s%8===4)noiseHit(bus,t,.16*A,.09,'highpass',1800)}
    if(s%2===0&&sec!==0)noiseHit(bus,t,.03*A,.02,'highpass',8000);
  }
};
function playStep(T,step,t,bus,sd){
  const bar=step>>4,s=step&15,B=T.bars;
  const sec=bar<4?0:bar>=B-4?3:(((bar-4)>>3)%3===2?2:1);
  let amp=1;if(sec===3)amp=Math.max(.04,1-(step-(B-4)*16)/64);if(bar<2)amp=.55+.45*(step/32);
  const chord=T.prog[Math.floor(bar/T.cb)%T.prog.length];
  const rnd=k=>fr(T.seed,(bar%4)+sec*10,s*7+k);
  GEN[T.G.k](T,{t,s,bar,sec,chord,amp,bus,sd,rnd});
}
const E={track:null,offset:0,playing:false,bus:null,src:null,timer:null,startTime:0,
  play(T,offset){ensureCtx();this.halt();this.track=T;this.offset=offset||0;
    this.bus=AC.createGain();this.bus.connect(MASTER);this.startTime=AC.currentTime+.06;this.playing=true;
    if(T.buffer){const src=AC.createBufferSource();src.buffer=T.buffer;src.connect(this.bus);src.start(this.startTime,this.offset);this.src=src}
    else{this.sd=60/T.bpm/4;this.step=Math.ceil(this.offset/this.sd-1e-6);this.next=this.startTime+(this.step*this.sd-this.offset);
      this.timer=setInterval(()=>this.sched(),25);this.sched()}
  },
  sched(){const ahead=document.hidden?1.6:.15;const T=this.track;
    while(this.next<AC.currentTime+ahead&&this.step<T.steps){playStep(T,this.step,this.next,this.bus,this.sd);this.step++;this.next+=this.sd}},
  pos(){if(!this.track)return 0;if(!this.playing)return this.offset;return Math.max(this.offset,this.offset+AC.currentTime-this.startTime)},
  halt(){if(this.timer){clearInterval(this.timer);this.timer=null}
    if(this.src){try{this.src.stop()}catch(e){}this.src=null}
    if(this.bus){const b=this.bus;b.gain.setTargetAtTime(0,AC.currentTime,.015);setTimeout(()=>b.disconnect(),250);this.bus=null}},
  pause(){this.offset=this.pos();this.playing=false;this.halt()},
  setOffset(o){this.offset=o}
};

/* ============ state ============ */
const KEY='gelombang.v1';
const S={likes:new Set(),playlists:[],recent:[],volume:.75,muted:false,shuffle:false,repeat:'off',panel:true};
/* ---- server PHP (api/api.php). Kalau tidak ada, aplikasi jalan pakai localStorage saja ---- */
const API='api/api.php';let SERVER=false;
async function api(action,opts={}){
  const r=await fetch(API+'?action='+action,opts);let data=null;
  try{data=await r.json()}catch(e){throw new Error('Respon server bukan JSON (status '+r.status+')')}
  if(!r.ok||data&&data.ok===false){const er=new Error(data&&data.error||'Server error '+r.status);er.status=r.status;throw er}
  return data;
}
function addServerSong(s){
  const t={id:s.id,title:s.title,artist:s.artist||'File lokal',album:'Unggahan',genre:'Lokal',dur:+s.duration||0,
    url:'music/'+encodeURIComponent(s.file),hue:hash(s.id)%360,style:1,local:true,server:true};
  if(!BY.has(t.id))LOCAL.push(t);BY.set(t.id,t);return t;
}
function readLocal(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}}
function applyState(d){
  if(d){S.likes=new Set((d.likes||[]).filter(get));S.playlists=(d.playlists||[]).map(p=>({...p,tracks:p.tracks.filter(get)}));
    S.recent=(d.recent||[]).filter(get);['volume','muted','shuffle','repeat','panel'].forEach(k=>{if(k in d)S[k]=d[k]})}
  else{const ids=g=>TRACKS.filter(t=>g.includes(t.genre)).map(t=>t.id);
    S.playlists=[{id:'pfokus',name:'Fokus Belajar',desc:'Lo-fi dan ambient untuk ngerjain tugas sampai larut.',tracks:ids(['Lo-fi','Ambient'])},
      {id:'pmalam',name:'Jalan Malam',desc:'Synthwave dan house buat perjalanan pulang.',tracks:ids(['Synthwave','House'])}];
    ['t2','t6','t9','t15'].forEach(i=>S.likes.add(i))}
  if(window.innerWidth<=1100)S.panel=false;
}
// id berawalan "u" = file yang hanya ada di memori (mode tanpa server), tidak ikut disimpan
let saveT;
function save(){
  const keep=i=>!i.startsWith('u');
  const d={likes:[...S.likes].filter(keep),playlists:S.playlists.map(p=>({...p,tracks:p.tracks.filter(keep)})),recent:S.recent.filter(keep),
    volume:S.volume,muted:S.muted,shuffle:S.shuffle,repeat:S.repeat,panel:S.panel};
  try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}
  if(SERVER){clearTimeout(saveT);saveT=setTimeout(()=>{
    api('save',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}).catch(err=>toast('Gagal menyimpan ke server: '+err.message))},400)}
}

const P={cur:null,playing:false,ctx:[],seq:[],pos:0,queue:[],ctxKey:null};

/* ============ playback control ============ */
function shuffled(arr,first){const a=arr.filter(x=>x!==first);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return first!=null?[first,...a]:a}
function playList(ids,i=0,key=null){if(!ids.length)return;P.ctx=ids.slice();P.ctxKey=key;
  if(S.shuffle){P.seq=shuffled(P.ctx,P.ctx[i]);P.pos=0}else{P.seq=P.ctx.slice();P.pos=i}
  startTrack(P.seq[P.pos])}
// lagu dari server diunduh & di-decode saat pertama kali diputar
async function ensureBuffer(t){
  if(t.buffer||!t.url)return true;ensureCtx();toast('Memuat '+t.title+'…');
  try{const r=await fetch(t.url);if(!r.ok)throw new Error(r.status);t.buffer=await AC.decodeAudioData(await r.arrayBuffer());t.dur=t.buffer.duration;return true}
  catch(e){toast('Gagal memuat '+t.title);return false}
}
function startTrack(id,offset=0){const t=get(id);if(!t)return;
  if(t.url&&!t.buffer){ensureBuffer(t).then(ok=>{if(ok)startTrack(id,offset)});return}
  E.play(t,offset);P.cur=id;P.playing=true;
  S.recent=[id,...S.recent.filter(x=>x!==id)].slice(0,12);save();refresh();setSession(t)}
function next(auto){
  if(auto&&S.repeat==='one')return startTrack(P.cur);
  if(P.queue.length)return startTrack(P.queue.shift());
  if(!P.seq.length)return;
  let p=P.pos+1;
  if(p>=P.seq.length){if(S.repeat==='all'){if(S.shuffle)P.seq=shuffled(P.ctx);p=0}
    else{P.pos=0;E.halt();E.playing=false;E.offset=0;P.cur=P.seq[0];E.track=get(P.cur);P.playing=false;refresh();return}}
  P.pos=p;startTrack(P.seq[p]);
}
function prev(){if(E.pos()>3||P.pos===0)return seek(0);P.pos--;startTrack(P.seq[P.pos])}
function toggle(){
  if(!P.cur){playList(TRACKS.slice(0,4).map(t=>t.id),0,'album:Jalan Pulang');return}
  const cur=get(P.cur);
  if(!P.playing&&cur.url&&!cur.buffer){startTrack(P.cur,E.offset);return}
  if(P.playing){E.pause();P.playing=false}else{E.play(cur,E.offset);P.playing=true}
  refresh();
}
function seek(sec){const t=get(P.cur);if(!t)return;sec=Math.max(0,Math.min(t.dur-.5,sec));if(P.playing)E.play(t,sec);else E.setOffset(sec);tickUI(true)}
function applyVolume(){if(MASTER)MASTER.gain.setTargetAtTime(S.muted?0:S.volume*S.volume,AC.currentTime,.02)}
function setShuffle(on){S.shuffle=on;if(P.seq.length){if(on){P.seq=shuffled(P.ctx,P.cur);P.pos=0}else{P.seq=P.ctx.slice();P.pos=Math.max(0,P.seq.indexOf(P.cur))}}save();refresh()}
function toggleLike(id){if(!id)return;if(S.likes.has(id)){S.likes.delete(id);toast('Dihapus dari Lagu yang disukai')}else{S.likes.add(id);toast('Ditambahkan ke Lagu yang disukai')}save();refresh()}
function upcoming(n=10){const out=P.queue.map((id,i)=>({id,q:i}));for(let i=P.pos+1;i<P.seq.length&&out.length<n;i++)out.push({id:P.seq[i],s:i});return out.slice(0,n)}
function setSession(t){try{if(!('mediaSession' in navigator))return;
  navigator.mediaSession.metadata=new MediaMetadata({title:t.title,artist:t.artist,album:t.album,artwork:[{src:tCover(t),sizes:'300x300',type:'image/jpeg'}]});
  const h={play:()=>{if(!P.playing)toggle()},pause:()=>{if(P.playing)toggle()},nexttrack:()=>next(),previoustrack:()=>prev()};
  for(const k in h)navigator.mediaSession.setActionHandler(k,h[k])}catch(e){}}

/* ============ views ============ */
let view={type:'home'};const hist=[];
const parseGo=g=>{const i=g.indexOf(':');return i<0?{type:g}:{type:g.slice(0,i),arg:g.slice(i+1)}};
const viewKey=v=>v.arg!=null?v.type+':'+v.arg:v.type;
function go(g){const v=typeof g==='string'?parseGo(g):g;if(viewKey(v)===viewKey(view)&&v.type!=='search')return;hist.push(view);view=v;renderMain(true);renderSide();closeMobilePanel()}
function back(){if(!hist.length)return;view=hist.pop();renderMain(true);renderSide()}
function closeMobilePanel(){if(window.innerWidth<=1100&&S.panel){S.panel=false;renderPanel();layout()}}

const LISTS=[];const reg=ids=>(LISTS.push(ids),LISTS.length-1);
function viewTracks(v){
  switch(v.type){
    case 'liked':return [...S.likes].reverse().filter(get);
    case 'playlist':{const p=S.playlists.find(p=>p.id===v.arg);return p?p.tracks.filter(get):[]}
    case 'album':return TRACKS.filter(t=>t.album===v.arg).map(t=>t.id);
    case 'artist':return TRACKS.filter(t=>t.artist===v.arg).map(t=>t.id);
    case 'genre':return TRACKS.filter(t=>t.genre===v.arg).map(t=>t.id);
    case 'local':return LOCAL.map(t=>t.id);
    case 'recent':return S.recent.filter(get);
  }return[];
}
function greet(){const h=new Date().getHours();return h<11?'Selamat pagi':h<15?'Selamat siang':h<18?'Selamat sore':'Selamat malam'}
const playFab=(go,label='Putar')=>{const on=P.ctxKey===go&&P.playing;return `<button class="play-fab" data-act="playgo" data-go="${esc(go)}" aria-label="${on?'Jeda':label}">${ic(on?'pause':'play')}</button>`};

function rows(ids,opts={}){
  if(!ids.length)return '';
  const k=reg(ids);
  return `<div class="tl"><div class="tl-head"><span>#</span><span>Judul</span><span class="c-album">Album</span><span></span><span>${ic('clock','sm')}</span><span></span></div>
  ${ids.map((id,i)=>{const t=get(id);const on=P.cur===id;const lk=S.likes.has(id);
    return `<div class="row${on?' on':''}${on&&P.playing?' playing':''}" data-act="playrow" data-list="${k}" data-i="${i}" data-key="${esc(opts.key||'')}">
      <span class="r-n"><span class="num">${i+1}</span><span class="r-play">${ic(on&&P.playing?'pause':'play','sm')}</span><span class="eq"><i></i><i></i><i></i></span></span>
      <span class="r-t"><img src="${tCover(t)}" alt=""><span class="r-tt"><b>${esc(t.title)}</b>${t.local?`<span>${esc(t.artist)}</span>`:`<a data-act="go" data-go="artist:${esc(t.artist)}">${esc(t.artist)}</a>`}</span></span>
      <span class="r-al c-album">${t.local?`<span>${esc(t.album)}</span>`:`<a data-act="go" data-go="album:${esc(t.album)}">${esc(t.album)}</a>`}</span>
      <button class="r-like${lk?' liked':''}" data-act="like" data-id="${id}" aria-label="${lk?'Batal sukai':'Sukai'}">${ic('heart','sm')}</button>
      <span class="r-d">${fmt(t.dur)}</span>
      <button class="r-more" data-act="more" data-id="${id}" data-pl="${esc(opts.pl||'')}" aria-label="Opsi lainnya">${ic('more','sm')}</button>
    </div>`}).join('')}</div>`;
}
function card(go,img,title,sub,round){return `<div class="card${round?' round-cv':''}" data-act="go" data-go="${esc(go)}" tabindex="0"><div class="cv"><img src="${img}" alt="">${playFab(go)}</div><b>${esc(title)}</b><small>${esc(sub)}</small></div>`}

function vHome(){
  const tiles=[{go:'liked',img:null,name:'Lagu yang disukai'},...S.playlists.map(p=>({go:'playlist:'+p.id,img:plCover(p),name:p.name})),...ALBUMS.map(a=>({go:'album:'+a.name,img:alCover(a),name:a.name}))].slice(0,6);
  const rec=S.recent.filter(get).slice(0,6);
  return `<h1 class="greet">${greet()}</h1>
  <div class="quick">${tiles.map(q=>`<div class="qt" data-act="go" data-go="${esc(q.go)}" tabindex="0">${q.img?`<img src="${q.img}" alt="">`:`<span class="liked-cover">${ic('heart','f')}</span>`}<span>${esc(q.name)}</span>${playFab(q.go)}</div>`).join('')}</div>
  ${rec.length?`<section class="sec"><div class="sec-head"><h2>Baru diputar</h2></div><div class="cards">${rec.map((id,i)=>{const t=get(id);return `<div class="card" data-act="playrecent" data-i="${i}" tabindex="0"><div class="cv"><img src="${tCover(t)}" alt=""><button class="play-fab" data-act="playrecent" data-i="${i}" aria-label="Putar">${ic(P.cur===id&&P.playing?'pause':'play')}</button></div><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></div>`}).join('')}</div></section>`:''}
  <section class="sec"><div class="sec-head"><h2>Mix harian</h2><small>Satu genre per mix</small></div><div class="cards">${Object.entries(GENRES).map(([g,G])=>card('genre:'+g,cover('mix:'+g,G.hue,G.style),g+' Mix',G.blurb)).join('')}</div></section>
  <section class="sec"><div class="sec-head"><h2>Album</h2></div><div class="cards">${ALBUMS.map(a=>card('album:'+a.name,alCover(a),a.name,a.artist)).join('')}</div></section>
  <section class="sec"><div class="sec-head"><h2>Artis</h2></div><div class="cards">${ARTISTS.map(a=>card('artist:'+a.name,arCover(a),a.name,'Artis · '+a.genre,true)).join('')}</div></section>`;
}
function hero({hue,img,liked,circle,eyebrow,title,desc,meta}){
  return `<header class="hero" style="--h:${hue}"><div class="hero-cv${circle?' circle':''}">${liked?`<span class="liked-cover">${ic('heart','lg')}</span>`:`<img src="${img}" alt="">`}</div>
  <div class="hero-txt"><span class="eyebrow">${eyebrow}</span><h1>${esc(title)}</h1>${desc?`<p>${esc(desc)}</p>`:''}<p class="meta">${meta}</p></div></header>`;
}
function metaLine(ids,lead){const d=ids.reduce((s,id)=>s+get(id).dur,0);return [lead,`${ids.length} lagu`,ids.length?fmtLong(d):null].filter(Boolean).join(' • ')}
function actionsRow(key,ids,extra=''){return `<div class="actions">${ids.length?playFab(key):''}${ids.length?`<button class="icon-btn${S.shuffle?' on':''}" data-act="shuffle" aria-label="Acak" title="Acak">${ic('shuffle')}</button>`:''}${extra}</div>`}
function vCollection(v){
  const ids=viewTracks(v);const key=viewKey(v);let h='',extra='',empty='';let pl='';
  if(v.type==='liked'){h=hero({hue:30,liked:true,eyebrow:'Playlist',title:'Lagu yang disukai',meta:metaLine(ids,'Koleksi kamu')});
    empty=`<div class="empty"><b>Lagu yang kamu sukai muncul di sini</b><span>Tekan ikon hati di lagu mana pun untuk menyimpannya.</span><button class="pill-btn" data-act="go" data-go="search">Cari lagu</button></div>`}
  else if(v.type==='playlist'){const p=S.playlists.find(p=>p.id===v.arg);if(!p)return `<div class="empty"><b>Playlist tidak ditemukan</b></div>`;pl=p.id;
    h=hero({hue:hash(p.id)%360,img:plCover(p),eyebrow:'Playlist',title:p.name,desc:p.desc,meta:metaLine(ids,'Dibuat oleh kamu')});
    extra=`<button class="icon-btn" data-act="plmenu" data-pl="${p.id}" aria-label="Opsi playlist">${ic('more','lg')}</button>`;
    empty=`<div class="empty"><b>Playlist ini masih kosong</b><span>Buka menu ⋯ di lagu mana pun, lalu pilih “Tambahkan ke playlist”.</span><button class="pill-btn" data-act="go" data-go="search">Cari lagu</button></div>`}
  else if(v.type==='album'){const a=ALBUMS.find(a=>a.name===v.arg);if(!a)return '';
    h=hero({hue:a.hue,img:alCover(a),eyebrow:'Album · '+a.genre,title:a.name,meta:metaLine(ids,`<a data-act="go" data-go="artist:${esc(a.artist)}">${esc(a.artist)}</a> • 2026`)})}
  else if(v.type==='artist'){const a=ARTISTS.find(a=>a.name===v.arg);if(!a)return '';
    h=hero({hue:(a.hue+180)%360,img:arCover(a),circle:true,eyebrow:'Artis',title:a.name,meta:metaLine(ids,a.genre)})}
  else if(v.type==='genre'){const G=GENRES[v.arg];h=hero({hue:G.hue,img:cover('mix:'+v.arg,G.hue,G.style),eyebrow:'Mix',title:v.arg+' Mix',desc:G.blurb+'.',meta:metaLine(ids,'Gelombang')})}
  else if(v.type==='local'){h=hero({hue:200,img:cover('local-hero',200,1),eyebrow:'File lokal',title:'Unggahan kamu',desc:SERVER?'File tersimpan di folder music/ di server dan tetap ada setelah halaman ditutup.':'Mode tanpa server: file hanya ada selama halaman terbuka.',meta:metaLine(ids,'Lokal')});
    extra=`<button class="ghost-btn" style="width:auto" data-act="upload">${ic('upload','sm')} Tambah file</button>`;
    empty=`<div class="empty"><b>Belum ada file</b><span>Pilih file MP3, WAV, OGG, atau M4A, atau seret ke jendela ini.</span><button class="pill-btn" data-act="upload">Pilih file</button></div>`}
  let more='';
  if(v.type==='artist'){const a=ALBUMS.filter(x=>x.artist===v.arg);more=`<section class="sec"><h2>Diskografi</h2><div class="cards">${a.map(x=>card('album:'+x.name,alCover(x),x.name,'2026 · Album')).join('')}</div></section>
    <section class="sec"><h2>Artis serupa</h2><div class="cards">${ARTISTS.filter(x=>x.name!==v.arg).slice(0,4).map(x=>card('artist:'+x.name,arCover(x),x.name,'Artis · '+x.genre,true)).join('')}</div></section>`}
  return h+actionsRow(key,ids,extra)+(ids.length?rows(ids,{key,pl}):empty)+more;
}
function vSearchShell(){return `<label class="sbox">${ic('search')}<input id="q" type="search" placeholder="Mau dengar apa?" autocomplete="off" aria-label="Cari lagu, artis, atau album"></label><div id="results" style="display:grid;gap:30px"></div>`}
let QUERY='';
function vResults(){
  const q=QUERY.trim().toLowerCase();
  if(!q)return `<section class="sec"><h2>Jelajahi semua</h2><div class="genres">${Object.entries(GENRES).map(([g,G])=>`<button class="genre" style="--h:${G.hue}" data-act="go" data-go="genre:${g}">${g}<small>${TRACKS.filter(t=>t.genre===g).length} lagu</small><img src="${cover('mix:'+g,G.hue,G.style)}" alt=""></button>`).join('')}</div></section>`;
  const all=TRACKS.concat(LOCAL);
  const tr=all.filter(t=>(t.title+' '+t.artist+' '+t.album+' '+t.genre).toLowerCase().includes(q)).map(t=>t.id);
  const ar=ARTISTS.filter(a=>a.name.toLowerCase().includes(q)||a.genre.toLowerCase().includes(q));
  const al=ALBUMS.filter(a=>(a.name+' '+a.artist).toLowerCase().includes(q));
  if(!tr.length&&!ar.length&&!al.length)return `<div class="empty"><b>Tidak ada hasil untuk “${esc(QUERY)}”</b><span>Periksa ejaan, atau coba kata yang lebih pendek.</span></div>`;
  let top='';
  if(ar.length&&ar[0].name.toLowerCase().startsWith(q)){const a=ar[0];top=`<div class="top-card" data-act="go" data-go="artist:${esc(a.name)}"><img src="${arCover(a)}" alt="" style="border-radius:50%"><b>${esc(a.name)}</b><span><span class="tag">Artis</span></span>${playFab('artist:'+a.name)}</div>`}
  else if(tr.length){const t=get(tr[0]);top=`<div class="top-card" data-act="playrow" data-list="${reg(tr)}" data-i="0"><img src="${tCover(t)}" alt=""><b>${esc(t.title)}</b><span style="color:var(--muted)">${esc(t.artist)} <span class="tag">Lagu</span></span><button class="play-fab" data-act="playrow" data-list="${reg(tr)}" data-i="0" aria-label="Putar">${ic(P.cur===t.id&&P.playing?'pause':'play')}</button></div>`}
  return `${tr.length?`<div class="top-res"><section class="sec"><h2>Hasil teratas</h2>${top}</section><section class="sec" style="min-width:0"><h2>Lagu</h2>${rows(tr.slice(0,5))}</section></div>`:''}
    ${ar.length?`<section class="sec"><h2>Artis</h2><div class="cards">${ar.map(a=>card('artist:'+a.name,arCover(a),a.name,'Artis',true)).join('')}</div></section>`:''}
    ${al.length?`<section class="sec"><h2>Album</h2><div class="cards">${al.map(a=>card('album:'+a.name,alCover(a),a.name,a.artist)).join('')}</div></section>`:''}`;
}
function libItems(){
  const it=[{go:'liked',mini:true,name:'Lagu yang disukai',sub:`Playlist • ${S.likes.size} lagu`}];
  S.playlists.forEach(p=>it.push({go:'playlist:'+p.id,img:plCover(p),name:p.name,sub:`Playlist • ${p.tracks.length} lagu`}));
  if(LOCAL.length)it.push({go:'local',img:cover('local-hero',200,1),name:'Unggahan kamu',sub:`File lokal • ${LOCAL.length} lagu`});
  ARTISTS.forEach(a=>it.push({go:'artist:'+a.name,img:arCover(a),name:a.name,sub:'Artis',round:true}));
  return it.map(x=>`<button class="lib-item${viewKey(view)===x.go?' on':''}${P.ctxKey===x.go&&P.playing?' playing':''}" data-act="go" data-go="${esc(x.go)}">${x.mini?`<span class="mini-liked">${ic('heart','sm')}</span>`:`<img src="${x.img}" alt="" ${x.round?'style="border-radius:50%"':''}>`}<span><b>${esc(x.name)}</b><small>${x.sub}</small></span></button>`).join('');
}
function vLibrary(){return `<div class="sec-head"><h1>Koleksi kamu</h1><span style="display:flex;gap:4px"><button class="icon-btn" data-act="upload" aria-label="Unggah lagu">${ic('upload')}</button><button class="icon-btn" data-act="newpl" aria-label="Buat playlist">${ic('plus')}</button></span></div><div style="display:grid;gap:2px;margin:-14px -10px 0">${libItems()}</div>`}

/* ============ rendering ============ */
function renderMain(reset){
  LISTS.length=0;const el=$('#view');
  if(view.type==='messages'||view.type==='chat'){
    // tampilan pesan hanya digambar saat berpindah halaman; pembaruannya ditangani sendiri (polling),
    // supaya ketikan dan posisi gulir tidak hilang setiap kali pemutar musik memanggil refresh()
    if(reset){
      el.className='view'+(SERVER&&ME&&view.type==='chat'?' chat-view':'');
      if(!SERVER)el.innerHTML=`<div class="empty"><b>Pesan butuh server PHP</b><span>Buka aplikasi lewat XAMPP atau <code>php -S</code> supaya akun dan pesan bisa dipakai.</span></div>`;
      else if(!ME)el.innerHTML=vAuth();
      else if(view.type==='messages'){el.innerHTML=vMessages();drawConvs();loadConvs().catch(authErr)}
      else{el.innerHTML=vChat();openChat(view.arg)}
    }
  }else if(view.type==='search'){
    if(!$('#q')||reset){el.className='view';el.innerHTML=vSearchShell();$('#q').value=QUERY;$('#q').addEventListener('input',e=>{QUERY=e.target.value;LISTS.length=0;$('#results').innerHTML=vResults()});if(reset&&window.innerWidth>760)$('#q').focus()}
    $('#results').innerHTML=vResults();
  }else{
    const coll=['liked','playlist','album','artist','genre','local'].includes(view.type);
    el.className='view'+(coll?' has-hero':'');
    el.innerHTML=view.type==='home'?vHome():view.type==='library'?vLibrary():vCollection(view);
  }
  if(reset)$('#scroll').scrollTop=0;
  $('#btn-back').disabled=!hist.length;
  $('#tabbar').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.go===view.type||(b.dataset.go==='library'&&['liked','playlist','local'].includes(view.type))||(b.dataset.go==='messages'&&view.type==='chat')));
}
function renderSide(){
  $('#nav').innerHTML=`<button class="${view.type==='home'?'on':''}" data-act="go" data-go="home">${ic('home')} Beranda</button><button class="${view.type==='search'?'on':''}" data-act="go" data-go="search">${ic('search')} Cari</button>${SERVER?`<button class="${view.type==='messages'||view.type==='chat'?'on':''}" data-act="go" data-go="messages">${ic('chat')} Pesan${badge(UNREAD)}</button>`:''}`;
  $('#lib').innerHTML=libItems();
  renderAcct();
  const tm=$('#tab-msg');if(tm){tm.hidden=!SERVER;tm.innerHTML=`${ic('chat','lg')}Pesan${badge(UNREAD)}`}
}
function renderPanel(){
  const b=$('#panel-body');const t=get(P.cur);
  if(!t){b.innerHTML=`<div class="empty"><b>Belum ada yang diputar</b><span>Pilih lagu, album, atau mix untuk mulai mendengarkan.</span><button class="pill-btn" data-act="toggle">Putar sesuatu</button></div>`;return}
  const lk=S.likes.has(t.id);
  const facts=t.local?['File lokal',fmt(t.dur)]:[`${t.bpm} BPM`,`${NOTE[t.base%12]} ${MODE_ID[t.scaleName]}`,t.genre,`${t.bars} birama`];
  const up=upcoming();
  b.innerHTML=`<img class="np-cv" src="${tCover(t)}" alt="Sampul ${esc(t.album)}">
  <div class="np-title"><div><b>${esc(t.title)}</b>${t.local?`<span style="color:var(--muted)">${esc(t.artist)}</span>`:`<a data-act="go" data-go="artist:${esc(t.artist)}">${esc(t.artist)}</a>`}</div><button class="icon-btn${lk?' liked':''}" data-act="like" data-id="${t.id}" aria-label="Sukai">${ic('heart','lg')}</button></div>
  <div class="facts">${facts.map(f=>`<span>${esc(f)}</span>`).join('')}</div>
  <canvas id="viz" aria-hidden="true"></canvas>
  <div class="np-ctrl"><div class="pb-seek"><span class="mono" data-cur>0:00</span><input type="range" min="0" max="1000" value="0" data-seek aria-label="Posisi lagu"><span class="mono" data-dur>0:00</span></div>${ctrlButtons()}</div>
  <div class="upnext"><h3>Berikutnya<small>${P.queue.length?P.queue.length+' di antrean':''}</small></h3>
  ${up.length?up.map(u=>{const x=get(u.id);return `<button class="un" data-act="jump" ${u.q!=null?`data-q="${u.q}"`:`data-s="${u.s}"`}><img src="${tCover(x)}" alt=""><span><b>${esc(x.title)}</b><small>${esc(x.artist)}</small></span>${u.q!=null?'<span class="q-badge">ANTREAN</span>':''}</button>`}).join(''):`<p style="margin:4px 6px 6px;color:var(--muted)">Tidak ada lagu berikutnya. Tambahkan lewat menu ⋯ di lagu mana pun.</p>`}</div>`;
  tickUI(true);
}
function ctrlButtons(){return `<div class="pb-btns">
  <button class="icon-btn${S.shuffle?' on':''}" data-act="shuffle" aria-label="Acak" title="Acak">${ic('shuffle')}</button>
  <button class="icon-btn" data-act="prev" aria-label="Sebelumnya" title="Sebelumnya">${ic('prev')}</button>
  <button class="pp" data-act="toggle" aria-label="${P.playing?'Jeda':'Putar'}">${ic(P.playing?'pause':'play')}</button>
  <button class="icon-btn" data-act="next" aria-label="Berikutnya" title="Berikutnya">${ic('next')}</button>
  <button class="icon-btn${S.repeat!=='off'?' on':''}" data-act="repeat" aria-label="Ulangi: ${S.repeat==='off'?'mati':S.repeat==='all'?'semua':'satu lagu'}" title="Ulangi">${ic('repeat')}${S.repeat==='one'?'<span class="rep-one">1</span>':''}</button></div>`}
function renderPlayer(){
  const t=get(P.cur);
  $('#pb-mid').innerHTML=ctrlButtons()+`<div class="pb-seek"><span class="mono" data-cur>0:00</span><input type="range" min="0" max="1000" value="0" data-seek aria-label="Posisi lagu"><span class="mono" data-dur>0:00</span></div>`;
  if(t){$('#pb-cv').src=tCover(t);$('#pb-t').textContent=t.title;const a=$('#pb-a');a.textContent=t.artist;
    if(t.local){a.removeAttribute('data-act')}else{a.dataset.act='go';a.dataset.go='artist:'+t.artist}
    const l=$('#pb-like');l.classList.toggle('liked',S.likes.has(t.id));l.hidden=false}
  else{$('#pb-like').hidden=true;$('#pb-cv').removeAttribute('src')}
  $('#pb-mute').innerHTML=ic(S.muted||S.volume===0?'mute':'vol');
  const v=$('#vol');v.value=Math.round((S.muted?0:S.volume)*100);v.style.setProperty('--p',v.value+'%');
  $('#pb-panel').classList.toggle('on',S.panel);
  document.title=t&&P.playing?`${t.title} · ${t.artist}`:'Gelombang';
}
function layout(){$('#app').classList.toggle('with-panel',S.panel)}
function refresh(){renderPlayer();renderPanel();renderSide();renderMain(false)}

let seeking=false;
function tickUI(force){
  const t=get(P.cur);const pos=t?E.pos():0;const d=t?t.dur:0;
  document.querySelectorAll('[data-seek]').forEach(s=>{if(seeking&&document.activeElement===s)return;s.value=d?Math.round(pos/d*1000):0;s.style.setProperty('--p',(s.value/10)+'%')});
  document.querySelectorAll('[data-cur]').forEach(e=>{if(!(seeking&&e.parentNode.contains(document.activeElement)))e.textContent=fmt(pos)});
  document.querySelectorAll('[data-dur]').forEach(e=>e.textContent=fmt(d));
}
setInterval(()=>{if(P.playing){const t=get(P.cur);if(t&&E.pos()>=t.dur-.03)next(true)}},200);
function frame(){
  if(P.playing)tickUI();
  const c=$('#viz');
  if(c&&S.panel&&ANALYSER){const w=c.clientWidth,h=c.clientHeight,dpr=devicePixelRatio||1;
    if(c.width!==w*dpr){c.width=w*dpr;c.height=h*dpr}
    const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,w,h);
    const data=new Uint8Array(ANALYSER.frequencyBinCount);ANALYSER.getByteFrequencyData(data);
    const n=40,bw=w/n,col=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    x.fillStyle=col;for(let i=0;i<n;i++){const v=P.playing?data[Math.floor(i*data.length*.8/n)]/255:0;const bh=Math.max(2,v*h);x.globalAlpha=.35+.65*v;x.fillRect(i*bw+1,h-bh,bw-2,bh)}x.globalAlpha=1}
  requestAnimationFrame(frame);
}

/* ============ menus, modals, toast ============ */
const menu=$('#menu');
function openMenu(anchor,html){
  menu.innerHTML=html;menu.hidden=false;const r=anchor.getBoundingClientRect();const w=menu.offsetWidth,h=menu.offsetHeight;
  let left=Math.min(r.right-w,innerWidth-w-8);left=Math.max(8,left);let top=r.bottom+4;if(top+h>innerHeight-8)top=Math.max(8,r.top-h-4);
  menu.style.left=left+'px';menu.style.top=top+'px';menu.querySelector('button')?.focus();
}
const closeMenu=()=>{menu.hidden=true};
function trackMenu(btn){const id=btn.dataset.id,pl=btn.dataset.pl;const t=get(id);
  openMenu(btn,`<button data-act="qnext" data-id="${id}">${ic('next2','sm')} Putar berikutnya</button>
  <button data-act="qadd" data-id="${id}">${ic('queue','sm')} Tambahkan ke antrean</button>
  <button data-act="like" data-id="${id}">${ic('heart','sm')} ${S.likes.has(id)?'Hapus dari Lagu yang disukai':'Simpan ke Lagu yang disukai'}</button>
  ${pl?`<button class="danger" data-act="plremove" data-id="${id}" data-pl="${esc(pl)}">${ic('trash','sm')} Hapus dari playlist ini</button>`:''}
  <hr><div class="mh">Tambahkan ke playlist</div>
  <button data-act="newpl" data-add="${id}">${ic('plus','sm')} Playlist baru</button>
  ${S.playlists.map(p=>`<button data-act="pladd" data-id="${id}" data-pl="${p.id}">${ic('library','sm')} ${esc(p.name)}</button>`).join('')}
  ${t.server?`<hr><button class="danger" data-act="songdel" data-id="${id}">${ic('trash','sm')} Hapus file dari server</button>`:''}
  ${t.local?'':`<hr><button data-act="go" data-go="artist:${esc(t.artist)}">${ic('user','sm')} Buka artis</button><button data-act="go" data-go="album:${esc(t.album)}">${ic('disc','sm')} Buka album</button>`}`)}
function modal({title,body,ok,danger,onOk}){
  const root=$('#modal-root');
  root.innerHTML=`<div class="modal-bg"><form class="modal" id="mform"><h2>${esc(title)}</h2>${body}<div class="modal-btns"><button type="button" class="btn-plain" data-close>Batal</button><button type="submit" class="${danger?'btn-danger':'pill-btn'}">${esc(ok)}</button></div></form></div>`;
  const close=()=>{root.innerHTML=''};
  root.querySelector('[data-close]').onclick=close;
  root.querySelector('.modal-bg').addEventListener('mousedown',e=>{if(e.target.classList.contains('modal-bg'))close()});
  root.querySelector('#mform').onsubmit=e=>{e.preventDefault();if(onOk(root)!==false)close()};
  (root.querySelector('input')||root.querySelector('[type=submit]')).focus();
}
function playlistForm(p,addId){
  modal({title:p?'Edit detail':'Buat playlist',ok:p?'Simpan':'Buat',
    body:`<label>Nama<input id="pl-name" maxlength="60" required value="${p?esc(p.name):'Playlist ku #'+(S.playlists.length+1)}"></label><label>Deskripsi (opsional)<textarea id="pl-desc" rows="3" maxlength="200" placeholder="Tulis sedikit tentang playlist ini">${p?esc(p.desc||''):''}</textarea></label>`,
    onOk:r=>{const name=r.querySelector('#pl-name').value.trim();if(!name){r.querySelector('#pl-name').focus();return false}
      const desc=r.querySelector('#pl-desc').value.trim();
      if(p){p.name=name;p.desc=desc;toast('Playlist disimpan')}
      else{const np={id:'p'+Date.now().toString(36),name,desc,tracks:addId?[addId]:[]};S.playlists.push(np);toast(addId?`Ditambahkan ke ${name}`:'Playlist dibuat');if(!addId){save();go('playlist:'+np.id);refresh();return}}
      save();refresh()}});
  setTimeout(()=>{const i=$('#pl-name');i&&i.select()},0);
}
let toastT;function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2200)}

/* ============ uploads ============ */
async function importFiles(files){
  const list=[...files].filter(f=>f.type.startsWith('audio/')||/\.(mp3|wav|ogg|m4a|aac|flac|opus|webm)$/i.test(f.name));
  if(!list.length){toast('Pilih file audio, misalnya MP3 atau WAV');return}
  ensureCtx();toast(`Memuat ${list.length} file…`);let ok=0;
  for(const f of list){let buf;
    // decode dulu di browser: memastikan file bisa diputar dan mendapatkan durasinya
    try{buf=await AC.decodeAudioData(await f.arrayBuffer())}catch(e){toast(`Format tidak didukung: ${f.name}`);continue}
    const name=f.name.replace(/\.[^.]+$/,'');
    let title=name,artist='File lokal';const m=name.split(' - ');if(m.length>=2){artist=m[0].trim();title=m.slice(1).join(' - ').trim()}
    if(SERVER){
      const fd=new FormData();fd.append('file',f);fd.append('title',title);fd.append('artist',artist);fd.append('duration',buf.duration.toFixed(2));
      try{const s=await api('upload',{method:'POST',body:fd});const t=addServerSong(s);t.buffer=buf;t.dur=buf.duration;ok++;continue}
      catch(e){toast(`Gagal mengunggah ${f.name}: ${e.message}`);await new Promise(r=>setTimeout(r,1800))}
    }
    // mode tanpa server (atau unggahan gagal): simpan di memori saja
    const id='u'+(LOCAL.length+1)+Date.now().toString(36);
    const t={id,title,artist,album:'Unggahan',genre:'Lokal',dur:buf.duration,buffer:buf,hue:Math.floor(Math.random()*360),style:1,local:true};
    LOCAL.push(t);BY.set(id,t);ok++}
  if(ok){toast(`${ok} lagu ditambahkan ke Unggahan kamu`);if(view.type==='local')refresh();else{go('local');refresh()}}
}
$('#file').addEventListener('change',e=>{importFiles(e.target.files);e.target.value=''});
let dragN=0;
addEventListener('dragenter',e=>{if([...e.dataTransfer.types].includes('Files')){dragN++;$('#drop').hidden=false}});
addEventListener('dragleave',()=>{if(--dragN<=0){dragN=0;$('#drop').hidden=true}});
addEventListener('dragover',e=>e.preventDefault());
addEventListener('drop',e=>{e.preventDefault();dragN=0;$('#drop').hidden=true;if(e.dataTransfer.files.length)importFiles(e.dataTransfer.files)});

/* ============ akun & pesan ============ */
let ME=null,UNREAD=0,AUTH_MODE='login',CONVS=[],convsLoaded=false,sending=false,pollT,uqT;
const seenUnread=new Map();
const CHAT={peer:null,ids:new Set(),last:0,busy:false,again:false};
const jpost=body=>({method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
const badge=n=>n?`<span class="badge">${n>99?'99+':n}</span>`:'';
const pad2=n=>String(n).padStart(2,'0');
const hm=d=>`${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
function avatar(u,cls=''){const n=(u.display||u.username||'?').trim();return `<span class="av ${cls}" style="--h:${hash(u.username)%360}" aria-hidden="true">${esc(n[0].toUpperCase())}</span>`}
function dayLabel(d){const t=new Date(),y=new Date();y.setDate(t.getDate()-1);
  if(d.toDateString()===t.toDateString())return 'Hari ini';if(d.toDateString()===y.toDateString())return 'Kemarin';
  try{return d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'})}catch(e){return d.toDateString()}}
function shortTime(iso){const d=new Date(iso);if(d.toDateString()===new Date().toDateString())return hm(d);
  try{return d.toLocaleDateString('id-ID',{day:'numeric',month:'short'})}catch(e){return d.toDateString()}}
function resetAccount(){ME=null;UNREAD=0;CONVS=[];seenUnread.clear();convsLoaded=false;CHAT.peer=null;CHAT.ids=new Set();CHAT.last=0}
// dipanggil saat request gagal; true kalau penyebabnya sesi habis
function authErr(e){
  if(e&&e.status===401&&ME){resetAccount();renderSide();toast('Sesi berakhir. Silakan masuk lagi.');
    if(view.type==='messages'||view.type==='chat')renderMain(true);return true}
  return false}
function setUnread(n){n=+n||0;if(n!==UNREAD){UNREAD=n;renderSide()}}

function renderAcct(){
  const el=$('#acct');if(!el)return;
  if(!SERVER){el.innerHTML='';return}
  el.innerHTML=ME
    ?`<div class="acct"><button class="acct-me" data-act="go" data-go="messages" title="Buka pesan">${avatar(ME,'sm')}<span><b>${esc(ME.display)}</b><small>@${esc(ME.username)}</small></span></button><button class="icon-btn" data-act="logout" title="Keluar" aria-label="Keluar">${ic('logout')}</button></div>`
    :`<button class="ghost-btn acct-in" data-act="go" data-go="messages">${ic('user','sm')} Masuk / Daftar</button>`;
}

function vAuth(){
  const reg=AUTH_MODE==='register';
  return `<div class="auth"><h1>${reg?'Buat akun':'Masuk'}</h1>
  <p class="auth-sub">${reg?'Daftar untuk berkirim pesan dengan pengguna lain di Gelombang.':'Masuk untuk membuka dan mengirim pesan.'}</p>
  <div class="seg"><button type="button" data-act="authmode" data-mode="login" class="${reg?'':'on'}">Masuk</button><button type="button" data-act="authmode" data-mode="register" class="${reg?'on':''}">Daftar</button></div>
  <form class="auth-form" data-form="auth">
    ${reg?`<label>Nama tampilan (opsional)<input name="display" maxlength="40" autocomplete="nickname" placeholder="Misalnya: Rara"></label>`:''}
    <label>Nama pengguna<input name="username" required minlength="3" maxlength="20" pattern="[A-Za-z0-9_]{3,20}" title="3–20 karakter: huruf, angka, garis bawah" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="huruf, angka, garis bawah"></label>
    <label>Kata sandi<input name="password" type="password" required minlength="6" maxlength="72" autocomplete="${reg?'new-password':'current-password'}" placeholder="minimal 6 karakter"></label>
    <p class="form-err" id="auth-err" role="alert"></p>
    <button class="pill-btn" type="submit">${reg?'Daftar':'Masuk'}</button>
  </form></div>`;
}
async function doAuth(f){
  const reg=AUTH_MODE==='register',fd=new FormData(f),btn=f.querySelector('[type=submit]'),err=$('#auth-err');
  const body={username:fd.get('username'),password:fd.get('password')};if(reg)body.display=fd.get('display')||'';
  err.textContent='';btn.disabled=true;
  try{const r=await api(reg?'register':'login',jpost(body));
    ME=r.user;toast(reg?`Akun dibuat. Selamat datang, ${ME.display}!`:`Halo lagi, ${ME.display}!`);
    renderSide();renderMain(true);schedulePoll()}
  catch(e){err.textContent=e.message;btn.disabled=false}
}

function vMessages(){
  return `<div class="sec-head"><h1>Pesan</h1></div>
  <div class="me-line">Masuk sebagai <b>${esc(ME.display)}</b> (@${esc(ME.username)}) · <button type="button" data-act="logout">Keluar</button></div>
  <label class="sbox">${ic('search')}<input id="uq" type="search" placeholder="Cari pengguna untuk mulai chat" autocomplete="off" aria-label="Cari pengguna"></label>
  <section class="sec" id="usec" hidden><h2>Hasil pencarian</h2><div class="convs" id="uresults"></div></section>
  <section class="sec"><h2>Percakapan</h2><div class="convs" id="convs"></div></section>`;
}
function drawConvs(){
  const el=$('#convs');if(!el)return;
  el.innerHTML=CONVS.length?CONVS.map(c=>`<button class="conv${c.unread?' unread':''}" data-act="go" data-go="chat:${esc(c.peer.username)}">${avatar(c.peer)}<span class="conv-t"><b>${esc(c.peer.display)}</b><small>${c.last.mine?'Kamu: ':''}${esc(c.last.text.replace(/\s+/g,' '))}</small></span><span class="conv-m"><small>${esc(shortTime(c.last.time))}</small>${badge(c.unread)}</span></button>`).join('')
    :`<div class="empty"><b>Belum ada percakapan</b><span>Cari nama pengguna di kolom atas, lalu pilih untuk mulai mengobrol.</span></div>`;
}
async function loadConvs(){
  const r=await api('conversations');CONVS=r.conversations;
  CONVS.forEach(c=>{const u=c.peer.username,prev=seenUnread.get(u)||0;
    if(convsLoaded&&c.unread>prev&&!(view.type==='chat'&&view.arg===u))toast('Pesan baru dari '+c.peer.display);
    seenUnread.set(u,c.unread)});
  convsLoaded=true;setUnread(r.unread);drawConvs();
}
async function searchUsers(q){
  const sec=$('#usec'),box=$('#uresults');if(!sec)return;
  if(!q){sec.hidden=true;return}
  try{const r=await api('users&q='+encodeURIComponent(q));
    const inp=$('#uq');if(!inp||inp.value.trim()!==q)return;   // hasil usang, abaikan
    sec.hidden=false;
    box.innerHTML=r.users.length?r.users.map(u=>`<button class="conv" data-act="go" data-go="chat:${esc(u.username)}">${avatar(u)}<span class="conv-t"><b>${esc(u.display)}</b><small>@${esc(u.username)}</small></span></button>`).join('')
      :`<div class="empty"><b>Tidak ada pengguna “${esc(q)}”</b><span>Pastikan temanmu sudah mendaftar, lalu coba nama penggunanya.</span></div>`;
  }catch(e){if(!authErr(e))toast(e.message)}
}

function vChat(){
  return `<div class="chat"><header class="chat-head"><div class="chat-who" id="chat-who"></div></header>
  <div class="msgs" id="msgs" aria-live="polite"></div>
  <form class="composer" data-form="chat"><textarea id="chat-input" rows="1" maxlength="1000" placeholder="Tulis pesan…" aria-label="Tulis pesan"></textarea><button class="send" type="submit" aria-label="Kirim">${ic('send')}</button></form></div>`;
}
async function openChat(name){
  CHAT.peer=null;CHAT.ids=new Set();CHAT.last=0;
  const who=$('#chat-who'),box=$('#msgs');
  who.innerHTML='<span class="muted">Memuat…</span>';
  try{const r=await api('messages&with='+encodeURIComponent(name));
    if(view.type!=='chat'||view.arg!==name)return;   // pengguna sudah pindah halaman
    CHAT.peer=r.peer;setUnread(r.unread);seenUnread.set(r.peer.username,0);
    who.innerHTML=`${avatar(r.peer)}<span><b>${esc(r.peer.display)}</b><small>@${esc(r.peer.username)}</small></span>`;
    box.dataset.day='';
    if(r.messages.length)addMsgs(r.messages,true);
    else box.innerHTML=`<p class="msgs-empty">Belum ada pesan. Sapa ${esc(r.peer.display)} dulu!</p>`;
    if(innerWidth>760)$('#chat-input').focus();
  }catch(e){if(view.type==='chat'&&!authErr(e)){who.innerHTML='';box.innerHTML=`<p class="msgs-empty">${esc(e.message)}</p>`}}
}
function addMsgs(list,toBottom){
  const box=$('#msgs');if(!box)return;
  const fresh=list.filter(m=>!CHAT.ids.has(m.id));if(!fresh.length)return;
  const stick=toBottom||box.scrollHeight-box.scrollTop-box.clientHeight<90;
  box.querySelector('.msgs-empty')?.remove();
  let lastDay=box.dataset.day||'';
  const html=fresh.map(m=>{CHAT.ids.add(m.id);CHAT.last=Math.max(CHAT.last,m.id);
    const d=new Date(m.time),day=d.toDateString();let sep='';
    if(day!==lastDay){lastDay=day;sep=`<div class="day">${esc(dayLabel(d))}</div>`}
    return sep+`<div class="msg ${m.mine?'me':'them'}"><div class="bub">${esc(m.text)}<small>${hm(d)}</small></div></div>`}).join('');
  box.dataset.day=lastDay;box.insertAdjacentHTML('beforeend',html);
  if(stick)box.scrollTop=box.scrollHeight;
}
// ambil pesan baru saja (id > CHAT.last); kalau sedang berjalan, ulangi setelah selesai
async function pollChat(){
  if(!CHAT.peer)return;
  if(CHAT.busy){CHAT.again=true;return}
  CHAT.busy=true;
  try{do{CHAT.again=false;if(!CHAT.peer)break;
      const name=CHAT.peer.username;
      const r=await api('messages&with='+encodeURIComponent(name)+'&after='+CHAT.last);
      if(!CHAT.peer||CHAT.peer.username!==name||view.type!=='chat')break;
      addMsgs(r.messages);setUnread(r.unread);
    }while(CHAT.again)}
  catch(e){authErr(e)}
  finally{CHAT.busy=false}
}
async function sendMsg(){
  const ta=$('#chat-input');if(!ta||!CHAT.peer||sending)return;
  const text=ta.value.trim();if(!text)return;
  sending=true;
  try{await api('send',jpost({to:CHAT.peer.username,text}));ta.value='';ta.style.height='auto';
    // ambil lewat polling supaya urutannya benar jika lawan bicara juga baru mengirim
    await pollChat();const box=$('#msgs');if(box)box.scrollTop=box.scrollHeight}
  catch(e){if(!authErr(e))toast(e.message)}
  finally{sending=false;ta.focus()}
}

async function pollNow(){
  if(!SERVER||!ME)return;
  try{if(view.type==='chat'&&CHAT.peer)await pollChat();
    else if(view.type!=='chat')await loadConvs()}
  catch(e){authErr(e)}
}
function schedulePoll(){clearTimeout(pollT);pollT=setTimeout(async()=>{await pollNow();schedulePoll()},document.hidden?10000:3000)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)pollNow()});

/* ============ events ============ */
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]');
  if(!menu.hidden&&!e.target.closest('#menu')&&!(el&&el.dataset.act==='more'))closeMenu();
  if(!el)return;const a=el.dataset.act;
  if(el.closest('#menu'))closeMenu();
  switch(a){
    case 'go':e.stopPropagation();go(el.dataset.go);break;
    case 'back':back();break;
    case 'playgo':{e.stopPropagation();const g=el.dataset.go;
      if(P.ctxKey===g&&P.cur){toggle();break}
      const ids=viewTracks(parseGo(g));if(ids.length)playList(ids,0,g);break}
    case 'playrow':{e.stopPropagation();const ids=LISTS[+el.dataset.list];const i=+el.dataset.i;if(!ids)break;
      if(ids[i]===P.cur){toggle();break}playList(ids,i,el.dataset.key||null);break}
    case 'playrecent':{e.stopPropagation();const ids=S.recent.filter(get).slice(0,6);const i=+el.dataset.i;if(ids[i]===P.cur){toggle();break}playList(ids,i,'recent');break}
    case 'toggle':toggle();break;
    case 'next':next();break;
    case 'prev':prev();break;
    case 'shuffle':setShuffle(!S.shuffle);break;
    case 'repeat':S.repeat=S.repeat==='off'?'all':S.repeat==='all'?'one':'off';save();refresh();break;
    case 'like':e.stopPropagation();toggleLike(el.dataset.id);break;
    case 'likecur':toggleLike(P.cur);break;
    case 'more':e.stopPropagation();if(!menu.hidden){closeMenu();break}trackMenu(el);break;
    case 'qnext':P.queue.unshift(el.dataset.id);toast('Akan diputar berikutnya');renderPanel();break;
    case 'qadd':P.queue.push(el.dataset.id);toast('Ditambahkan ke antrean');renderPanel();break;
    case 'pladd':{const p=S.playlists.find(p=>p.id===el.dataset.pl);if(!p)break;
      if(p.tracks.includes(el.dataset.id)){toast(`Sudah ada di ${p.name}`);break}p.tracks.push(el.dataset.id);save();toast(`Ditambahkan ke ${p.name}`);refresh();break}
    case 'plremove':{const p=S.playlists.find(p=>p.id===el.dataset.pl);if(!p)break;p.tracks=p.tracks.filter(x=>x!==el.dataset.id);save();toast(`Dihapus dari ${p.name}`);refresh();break}
    case 'newpl':playlistForm(null,el.dataset.add||null);break;
    case 'plmenu':{const p=S.playlists.find(p=>p.id===el.dataset.pl);openMenu(el,`<button data-act="pledit" data-pl="${p.id}">${ic('edit','sm')} Edit detail</button><button data-act="plshuffle" data-pl="${p.id}">${ic('shuffle','sm')} Putar acak</button><hr><button class="danger" data-act="pldel" data-pl="${p.id}">${ic('trash','sm')} Hapus playlist</button>`);break}
    case 'pledit':playlistForm(S.playlists.find(p=>p.id===el.dataset.pl));break;
    case 'plshuffle':{const g='playlist:'+el.dataset.pl;S.shuffle=true;save();const ids=viewTracks(parseGo(g));if(ids.length)playList(ids,Math.floor(Math.random()*ids.length),g);else toast('Playlist ini masih kosong');break}
    case 'pldel':{const p=S.playlists.find(p=>p.id===el.dataset.pl);
      modal({title:'Hapus playlist?',danger:true,ok:'Hapus',body:`<p>“${esc(p.name)}” akan dihapus dari Koleksi kamu. Tindakan ini tidak bisa dibatalkan.</p>`,
        onOk:()=>{S.playlists=S.playlists.filter(x=>x!==p);save();toast('Playlist dihapus');if(view.type==='playlist'&&view.arg===p.id){view={type:'home'}}refresh();renderMain(true)}});break}
    case 'songdel':{const t=get(el.dataset.id);if(!t)break;
      modal({title:'Hapus file?',danger:true,ok:'Hapus',body:`<p>“${esc(t.title)}” akan dihapus dari folder music/ di server, juga dari playlist dan Lagu yang disukai.</p>`,
        onOk:()=>{api('delete',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:t.id})})
          .then(()=>{const id=t.id;LOCAL=LOCAL.filter(x=>x.id!==id);BY.delete(id);S.likes.delete(id);S.recent=S.recent.filter(x=>x!==id);
            S.playlists.forEach(p=>p.tracks=p.tracks.filter(x=>x!==id));P.queue=P.queue.filter(x=>x!==id);
            if(P.cur===id){E.halt();E.playing=false;E.track=null;E.offset=0;P.playing=false;P.cur=null}
            const ci=P.seq.indexOf(id);if(ci>=0){P.seq.splice(ci,1);if(ci<P.pos)P.pos--}P.ctx=P.ctx.filter(x=>x!==id);
            save();toast('File dihapus');refresh()})
          .catch(err=>toast('Gagal menghapus: '+err.message))}});break}
    case 'authmode':AUTH_MODE=el.dataset.mode==='register'?'register':'login';renderMain(true);break;
    case 'logout':api('logout',jpost({})).catch(()=>{}).then(()=>{resetAccount();toast('Kamu sudah keluar');renderSide();
      if(view.type==='messages'||view.type==='chat')renderMain(true)});break;
    case 'upload':$('#file').click();break;
    case 'togglepanel':S.panel=!S.panel;save();layout();renderPanel();renderPlayer();break;
    case 'openpanel':if(!S.panel){S.panel=true;save();layout();renderPanel();renderPlayer()}break;
    case 'mute':S.muted=!S.muted;if(!S.muted&&S.volume===0)S.volume=.5;applyVolume();save();renderPlayer();break;
    case 'jump':{if(el.dataset.q!=null){const id=P.queue.splice(+el.dataset.q,1)[0];startTrack(id)}else{P.pos=+el.dataset.s;startTrack(P.seq[P.pos])}break}
  }
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(!menu.hidden)closeMenu();else if($('#modal-root').innerHTML)$('#modal-root').innerHTML='';return}
  const tag=e.target.tagName;if(tag==='INPUT'&&e.target.type!=='range'||tag==='TEXTAREA')return;
  if((e.key==='Enter'||e.key===' ')&&e.target.matches('.card,.qt')){e.preventDefault();e.target.click();return}
  if(e.target.matches('button')&&(e.key===' '||e.key==='Enter'))return;
  if(e.key===' '){e.preventDefault();toggle()}
  else if(e.key==='ArrowRight'&&tag!=='INPUT'){seek(E.pos()+5)}
  else if(e.key==='ArrowLeft'&&tag!=='INPUT'){seek(E.pos()-5)}
  else if(e.key.toLowerCase()==='n'&&!e.ctrlKey&&!e.metaKey)next();
  else if(e.key.toLowerCase()==='p'&&!e.ctrlKey&&!e.metaKey)prev();
  else if(e.key.toLowerCase()==='l'&&!e.ctrlKey&&!e.metaKey)toggleLike(P.cur);
  else if(e.key==='/'){e.preventDefault();go('search')}
});
document.addEventListener('input',e=>{
  if(e.target.matches('[data-seek]')){seeking=true;const t=get(P.cur);e.target.style.setProperty('--p',(e.target.value/10)+'%');
    if(t)e.target.parentNode.querySelector('[data-cur]').textContent=fmt(e.target.value/1000*t.dur)}
  if(e.target.id==='vol'){S.volume=e.target.value/100;S.muted=false;e.target.style.setProperty('--p',e.target.value+'%');applyVolume();$('#pb-mute').innerHTML=ic(S.volume===0?'mute':'vol')}
});
document.addEventListener('change',e=>{
  if(e.target.matches('[data-seek]')){seeking=false;const t=get(P.cur);if(t)seek(e.target.value/1000*t.dur);else e.target.value=0}
  if(e.target.id==='vol')save();
});
document.addEventListener('submit',e=>{
  const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();
  if(f.dataset.form==='auth')doAuth(f);else if(f.dataset.form==='chat')sendMsg();
});
document.addEventListener('keydown',e=>{
  if(e.target.id==='chat-input'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();sendMsg()}   // Shift+Enter = baris baru
});
document.addEventListener('input',e=>{
  if(e.target.id==='chat-input'){const t=e.target;t.style.height='auto';t.style.height=Math.min(t.scrollHeight,140)+'px'}
  if(e.target.id==='uq'){clearTimeout(uqT);const q=e.target.value.trim();uqT=setTimeout(()=>searchUsers(q),250)}
});
document.addEventListener('scroll',closeMenu,true);
addEventListener('resize',()=>{closeMenu()});

/* ============ boot ============ */
$('#brand-mark').innerHTML=ic('wave');
$('#btn-newpl').innerHTML=ic('plus');
$('#btn-upload').innerHTML=ic('upload','sm')+' Unggah lagu sendiri';
$('#btn-back').innerHTML=ic('back');
$('#btn-panel-top').innerHTML=ic('panel');
$('#btn-panel-close').innerHTML=ic('close');
$('#pb-panel').innerHTML=ic('queue');
$('#pb-like').innerHTML=ic('heart');
$('#tabbar').innerHTML=`<button data-act="go" data-go="home">${ic('home','lg')}Beranda</button><button data-act="go" data-go="search">${ic('search','lg')}Cari</button><button data-act="go" data-go="library">${ic('library','lg')}Koleksi</button><button id="tab-msg" data-act="go" data-go="messages" hidden></button>`;
clockTick();
(async function boot(){
  try{SERVER=!!(await api('ping')).ok}catch(e){SERVER=false}
  if(SERVER){try{ME=(await api('me')).user}catch(e){ME=null}}
  let d=null;
  if(SERVER){
    try{(await api('songs')).forEach(addServerSong)}catch(e){}
    try{d=(await api('state')).state}catch(e){}
  }
  if(!d)d=readLocal();
  applyState(d);
  if(SERVER&&!d)save();
  const st=$('#srv-status');st.textContent=SERVER?'● Tersimpan di server PHP':'● Mode offline (tanpa PHP)';st.classList.toggle('on',SERVER);
  P.cur=S.recent.find(get)||null;
  if(P.cur){const t=get(P.cur);
    if(t.local){P.ctx=LOCAL.map(x=>x.id);P.ctxKey='local'}else{P.ctx=TRACKS.filter(x=>x.album===t.album).map(x=>x.id);P.ctxKey='album:'+t.album}
    P.seq=P.ctx.slice();P.pos=P.seq.indexOf(P.cur);E.track=t}
  layout();refresh();renderMain(true);requestAnimationFrame(frame);
  if(SERVER&&ME){pollNow();schedulePoll()}
})();
function clockTick(){const d=new Date();const p=n=>String(n).padStart(2,'0');
  $('#clock-t').textContent=`${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
  let ds='';try{ds=d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}catch(e){ds=d.toDateString()}
  $('#clock-d').textContent=ds;$('#clock').title=ds;
  const g=document.querySelector('.greet');if(g&&g.textContent!==greet())g.textContent=greet();
  setTimeout(clockTick,1000-d.getMilliseconds()+5)}
