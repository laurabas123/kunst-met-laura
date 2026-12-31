/* Laura 31-12: rijk ingerichte, realistische interieurs (Versailles e.d.) met passende vloeren */
(function(){ try{ const G=window.__VG; if(!G) return; const {fig,chip,say,S,E,W,ART,BGT,walkers,env,coin,frame,easel,candle,note,heart,thought,sky,stars,fire}=G;
try{ Object.assign(window.IMGO||(window.IMGO={}),{z_gob:'img/rf/z_gob.jpg?v=1',z_gal:'img/rf/z_gal.jpg?v=1',z_tablec:'img/rf/z_table.png?v=1',z_chairc:'img/rf/z_chair.png?v=1'}); }catch(e){}
const L=(a,b,t)=>a+(b-a)*t;
let UID=0; const uid=p=>p+(++UID);
/* ---------- vloeren ---------- */
const parquet=(y0,y1,vx,c1,c2)=>{ /* Versailles-parket: ruitpatroon in perspectief */ const id=uid('pq'); vx=vx||200; let s=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c2||'#6a4424'}"/><stop offset="1" stop-color="${c1||'#a8743e'}"/></linearGradient></defs><rect y="${y0}" width="400" height="${y1-y0}" fill="url(#${id})"/>`;
 for(let i=-10;i<=10;i++){ s+=`<path d="M${vx+i*6} ${y0} L${vx+i*70} ${y1}" stroke="#3a2412" stroke-width="1.2" opacity=".55"/>`; }
 for(let k=0;k<9;k++){ const t=Math.pow(k/8,1.7); const y=L(y0,y1,t); s+=`<path d="M0 ${y} H400" stroke="#3a2412" stroke-width="${.6+t*1.4}" opacity=".5"/>`; }
 for(let k=0;k<8;k++){ const t=Math.pow((k+.5)/8,1.7), y=L(y0,y1,t); for(let i=-6;i<=6;i++){ const x=L(vx+i*6,vx+i*70,t), w=L(3,35,t)/2, h=L(1,10,t); s+=`<path d="M${x-w} ${y} L${x} ${y-h} L${x+w} ${y} L${x} ${y+h}z" fill="none" stroke="#c89858" stroke-width=".6" opacity=".45"/>`; } }
 return s+`<rect y="${y0}" width="400" height="${y1-y0}" fill="#fff" opacity=".04"/>`; };
const marbleFloor=(y0,y1,vx,a,b)=>{ vx=vx||200; let s=`<rect y="${y0}" width="400" height="${y1-y0}" fill="${a||'#e8e0d0'}"/>`; const rows=9; for(let k=0;k<rows;k++){ const t0=Math.pow(k/rows,1.6), t1=Math.pow((k+1)/rows,1.6); const ya=L(y0,y1,t0), yb=L(y0,y1,t1); for(let i=-9;i<9;i++){ if((i+k)%2) continue; const xa0=L(vx+i*5,vx+i*60,t0), xa1=L(vx+(i+1)*5,vx+(i+1)*60,t0), xb0=L(vx+i*5,vx+i*60,t1), xb1=L(vx+(i+1)*5,vx+(i+1)*60,t1); s+=`<path d="M${xa0} ${ya} L${xa1} ${ya} L${xb1} ${yb} L${xb0} ${yb}z" fill="${b||'#3a3436'}" opacity=".85"/>`; } } return s; };
const rug=(cx,y,w,h,c)=>`<g transform="translate(${cx} ${y})"><path d="M${-w/2} ${h} L${w/2} ${h} L${w*.36} 0 L${-w*.36} 0z" fill="${c||'#7a1a22'}"/><path d="M${-w/2+10} ${h-6} L${w/2-10} ${h-6} L${w*.36-8} 5 L${-w*.36+8} 5z" fill="none" stroke="#e0b44a" stroke-width="2.5"/><ellipse cx="0" cy="${h/2}" rx="${w/6}" ry="${h/4}" fill="none" stroke="#e0b44a" stroke-width="2"/></g>`;
/* ---------- decor ---------- */
const chandelier=(x,y,s,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -60 V0" stroke="#b8902a" stroke-width="2"/><ellipse cx="0" cy="6" rx="26" ry="7" fill="#e8c34a" stroke="#8a6a1a"/>${[-24,-12,0,12,24].map((dx,i)=>`<path d="M${dx} 6 q${dx/3} 14 0 22" stroke="#d8b040" stroke-width="2" fill="none"/><circle cx="${dx}" cy="0" r="2.4" fill="#fff6c8"/><path d="M${dx} -2 q2 -6 0 -10 q-2 4 0 10z" fill="#ffd27a" class="vg-flick"/>`).join('')}${[...Array(9)].map((_,i)=>`<circle class="vg-pulse" style="animation-delay:-${(i*.23+(d||0)).toFixed(2)}s" cx="${-22+i*5.5}" cy="${14+i%3*6}" r="1.8" fill="#eaf6ff"/>`).join('')}<circle cy="10" r="38" fill="#ffe8a0" opacity=".14"/></g>`;
const torchere=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="0" width="16" height="10" fill="#c8a03a"/><path d="M-4 0 q-6 -40 0 -70 q6 30 4 70z" fill="#e0b84a"/><circle cy="-80" r="8" fill="#e0b84a"/><path d="M-14 -88 h28" stroke="#c8a03a" stroke-width="3"/>${[-12,0,12].map(dx=>`<path d="M${dx} -92 q3 -7 0 -12 q-3 5 0 12z" fill="#ffd27a" class="vg-flick"/>`).join('')}</g>`;
const orange=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 0 h32 l-4 28 h-24z" fill="#f4f0e8" stroke="#2a5a3a" stroke-width="2"/><path d="M-12 6 h24 M-12 14 h24" stroke="#2a5a3a" stroke-width="1.5"/><rect x="-2" y="-30" width="4" height="30" fill="#5a3a1e"/><circle cy="-46" r="22" fill="#2a5a2a"/>${[[-8,-50],[6,-40],[10,-56],[-12,-38]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#f08a1a"/>`).join('')}</g>`;
const statue=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="0" width="28" height="30" fill="#d8d2c8"/><path d="M-8 0 q-4 -40 4 -56 q10 -4 10 8 q-2 20 6 48z" fill="#ece8e0"/><circle cx="0" cy="-62" r="8" fill="#ece8e0"/><path d="M4 -48 l16 -18" stroke="#ece8e0" stroke-width="5"/></g>`;
const table=(x,y,w)=>`<g transform="translate(${x} ${y})"><image href="${ART('z_tablec')}" x="${-w/2}" y="0" width="${w}" height="${w*318/700}"/><rect x="${-w/2}" y="-4" width="${w}" height="8" rx="2" fill="#8a6a5a"/><rect x="${-w/2}" y="-4" width="${w}" height="3" fill="#b8988a"/></g>`;
const chair=(x,y,h)=>`<image href="${ART('z_chairc')}" x="${x-h*530/1400}" y="${y-h}" width="${h*530/700}" height="${h}"/>`;
const gilt=(id)=>`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a6a1a"/><stop offset=".5" stop-color="#f4d36a"/><stop offset="1" stop-color="#8a6a1a"/></linearGradient>`;
const beams=(pts)=>pts.map((p,i)=>`<path class="vg-pulse" style="animation-delay:-${i*.7}s" d="${p}" fill="#fff4c8" opacity=".10"/>`).join('');

/* ---------- De Spiegelzaal in perspectief ---------- */
function GALLERY(o){ o=o||{}; const vx=200, vy=240, F=470, back={x0:160,x1:240,y0:180,y1:300};
 const depth=t=>({xl:L(0,back.x0,t),xr:L(400,back.x1,t),yt:L(30,back.y0,t),yb:L(F,back.y1,t)});
 const gid=uid('gl'), mid=uid('mi'), wid=uid('wi'), cid=uid('ce');
 let s=`<defs>${gilt(gid)}<linearGradient id="${mid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe8ee"/><stop offset=".6" stop-color="#9fb2bf"/><stop offset="1" stop-color="#c8d4dc"/></linearGradient><linearGradient id="${wid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe6f6"/><stop offset="1" stop-color="#fff8e0"/></linearGradient><linearGradient id="${cid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8c470"/><stop offset="1" stop-color="#b88a3a"/></linearGradient></defs>`;
 s+=`<rect width="400" height="500" fill="#c49a4a"/>`;
 /* plafond: gewelf met beschilderde vakken */
 s+=`<path d="M0 30 L400 30 L${back.x1} ${back.y0} L${back.x0} ${back.y0}z" fill="url(#${cid})"/>`;
 const ts=[0,.22,.4,.55,.67,.77,.85,.91,.96,1];
 for(let k=0;k<ts.length-1;k++){ const a=depth(ts[k]), b=depth(ts[k+1]); const ya=a.yt, yb=b.yt; const cx=200; const wa=(a.xr-a.xl)*.32, wb=(b.xr-b.xl)*.32; s+=`<path d="M${cx-wa} ${ya+6} L${cx+wa} ${ya+6} L${cx+wb} ${yb} L${cx-wb} ${yb}z" fill="${k%2?'#7aa0c8':'#9ab8d8'}" stroke="#f0d070" stroke-width="${2-k*.18}"/>`; s+=`<ellipse cx="${cx}" cy="${(ya+yb)/2+3}" rx="${(wa+wb)/3.2}" ry="${(yb-ya)/4}" fill="#f4ecd8" opacity=".55"/>`; s+=`<path d="M${a.xl} ${ya} L${cx-wa} ${ya+6} M${a.xr} ${ya} L${cx+wa} ${ya+6}" stroke="#a87a2a" stroke-width="1"/>`; }
 /* achterwand: boog met spiegel en schilderij */
 s+=`<rect x="${back.x0}" y="${back.y0}" width="${back.x1-back.x0}" height="${back.y1-back.y0}" fill="#d8b060"/><path d="M${back.x0+14} ${back.y1} V${back.y0+40} q${(back.x1-back.x0)/2-14} -34 ${back.x1-back.x0-28} 0 V${back.y1}z" fill="url(#${mid})"/>`;
 s+=`<image href="${ART(o.backArt||['st_l2','lou3'])}" x="${back.x0+22}" y="${back.y0+30}" width="${back.x1-back.x0-44}" height="${(back.y1-back.y0)*.5}" preserveAspectRatio="xMidYMid slice"/><rect x="${back.x0+22}" y="${back.y0+30}" width="${back.x1-back.x0-44}" height="${(back.y1-back.y0)*.5}" fill="none" stroke="url(#${gid})" stroke-width="3"/>`;
 /* linkerwand: ramen ; rechterwand: spiegelbogen */
 for(let k=0;k<ts.length-1;k++){ const a=depth(ts[k]), b=depth(ts[k+1]); const pad=(b.xl-a.xl)*.16, pad2=(a.xr-b.xr)*.16;
  const wa=L(a.xl,b.xl,.18), wb=L(a.xl,b.xl,.82), ra=L(a.xr,b.xr,.18), rb=L(a.xr,b.xr,.82);
  const yTop=t=>L(a.yt,b.yt,t)+ (L(a.yb,b.yb,t)-L(a.yt,b.yt,t))*.10, yBot=t=>L(a.yb,b.yb,t)-(L(a.yb,b.yb,t)-L(a.yt,b.yt,t))*.08;
  /* wandvlak tussen ramen: marmer pilaster */
  s+=`<path d="M${a.xl} ${a.yt} L${wa} ${L(a.yt,b.yt,.18)} L${wa} ${L(a.yb,b.yb,.18)} L${a.xl} ${a.yb}z" fill="#5a7a5a"/><path d="M${a.xl+(wa-a.xl)*.35} ${L(a.yt,b.yt,.06)+10} L${a.xl+(wa-a.xl)*.65} ${L(a.yt,b.yt,.12)+10} L${a.xl+(wa-a.xl)*.65} ${L(a.yb,b.yb,.12)} L${a.xl+(wa-a.xl)*.35} ${L(a.yb,b.yb,.06)}z" fill="url(#${gid})" opacity=".9"/>`;
  s+=`<path d="M${a.xr} ${a.yt} L${ra} ${L(a.yt,b.yt,.18)} L${ra} ${L(a.yb,b.yb,.18)} L${a.xr} ${a.yb}z" fill="#6a5a6a"/><path d="M${a.xr-(a.xr-ra)*.35} ${L(a.yt,b.yt,.06)+10} L${a.xr-(a.xr-ra)*.65} ${L(a.yt,b.yt,.12)+10} L${a.xr-(a.xr-ra)*.65} ${L(a.yb,b.yb,.12)} L${a.xr-(a.xr-ra)*.35} ${L(a.yb,b.yb,.06)}z" fill="url(#${gid})" opacity=".9"/>`;
  /* raam links */
  s+=`<path d="M${wa} ${yBot(.18)} L${wa} ${yTop(.18)+12} Q${(wa+wb)/2} ${yTop(.5)-8} ${wb} ${yTop(.82)+12} L${wb} ${yBot(.82)}z" fill="url(#${wid})" stroke="url(#${gid})" stroke-width="${3-k*.25}"/>`;
  for(let m=1;m<4;m++){ const yy=t=>L(yTop(t)+12,yBot(t),m/4); s+=`<path d="M${wa} ${yy(.18)} L${wb} ${yy(.82)}" stroke="#c8a040" stroke-width="${1.2-k*.1}"/>`; }
  s+=`<path d="M${(wa+wb)/2} ${L(yTop(.18),yTop(.82),.5)} V${L(yBot(.18),yBot(.82),.5)}" stroke="#c8a040" stroke-width="${1.2-k*.1}"/>`;
  /* spiegelboog rechts: 21 spiegelruitjes per boog */
  s+=`<path d="M${ra} ${yBot(.18)} L${ra} ${yTop(.18)+12} Q${(ra+rb)/2} ${yTop(.5)-8} ${rb} ${yTop(.82)+12} L${rb} ${yBot(.82)}z" fill="url(#${mid})" stroke="url(#${gid})" stroke-width="${3-k*.25}"/>`;
  for(let m=1;m<5;m++){ const yy=t=>L(yTop(t)+12,yBot(t),m/5); s+=`<path d="M${ra} ${yy(.18)} L${rb} ${yy(.82)}" stroke="#b8902a" stroke-width="${1-k*.08}"/>`; }
  s+=`<path class="vg-pulse" style="animation-delay:-${k*.4}s" d="M${ra-(ra-rb)*.25} ${yBot(.3)} L${ra-(ra-rb)*.45} ${yTop(.45)+20} L${ra-(ra-rb)*.55} ${yTop(.5)+20} L${ra-(ra-rb)*.35} ${yBot(.4)}z" fill="#fff" opacity=".35"/>`;
  if(k<6&&k%2===0){ s+=torchere((ra+rb)/2+ (k?0:-6), yBot(.5)+2, .7-k*.09); s+=torchere((wa+wb)/2, yBot(.5)+2, .7-k*.09); }
 }
 /* vloer */
 s+=`<path d="M0 ${F} L400 ${F} L${back.x1} ${back.y1} L${back.x0} ${back.y1}z" fill="#8a5a2a"/>`;
 s+=`<svg x="0" y="0" width="400" height="500" viewBox="0 0 400 500"><clipPath id="${gid}c"><path d="M0 ${F} L400 ${F} L${back.x1} ${back.y1} L${back.x0} ${back.y1}z"/></clipPath><g clip-path="url(#${gid}c)">${parquet(back.y1,F,vx)}</g></svg>`;
 s+=`<rect y="${F}" width="400" height="${500-F}" fill="#7a4a22"/>${parquet(F,500,vx,'#9a6634','#7a4a22')}`;
 /* licht door de ramen */
 s+=beams([`M20 120 L110 160 L250 470 L60 470z`,`M90 170 L150 190 L260 400 L160 400z`]);
 /* kroonluchters, sinaasappelboompjes, beelden */
 s+=chandelier(200,95,1.15,0)+chandelier(200,160,.75,.4)+chandelier(200,205,.45,.8);
 s+=orange(330,400,.9)+orange(70,400,.9)+statue(360,330,.8);
 s+=`<g opacity=".9">${walkers(3,300,['#8a2a4a','#2a4a8a','#c8a83a']).replace(/translate\(([-\d.]+) 300\)/g,(m,x)=>`translate(${x} 300) scale(.55)`)}</g>`;
 return s; }

/* ---------- De slaapkamer van de koning ---------- */
function CHAMBRE(){ const g=uid('cg'), b=uid('br'); let s=`<defs>${gilt(g)}<pattern id="${b}" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#8a1a1a"/><path d="M8 2 q4 6 0 12 q-4 -6 0 -12z" fill="#d8a83a" opacity=".85"/><circle cx="0" cy="0" r="2" fill="#d8a83a"/><circle cx="16" cy="16" r="2" fill="#d8a83a"/></pattern></defs>`;
 s+=`<rect width="400" height="340" fill="#f4ecd8"/>`;
 /* gouden lambrisering en pilasters */
 for(let i=0;i<6;i++){ const x=i*80-20; s+=`<rect x="${x}" y="40" width="14" height="300" fill="url(#${g})"/><rect x="${x+22}" y="70" width="46" height="110" fill="none" stroke="#c8a040" stroke-width="2"/><rect x="${x+22}" y="200" width="46" height="110" fill="none" stroke="#c8a040" stroke-width="2"/>`; }
 s+=`<rect width="400" height="40" fill="#e0c070"/><path d="M0 40 H400" stroke="#8a6a1a" stroke-width="3"/>${[...Array(20)].map((_,i)=>`<circle cx="${10+i*20}" cy="20" r="5" fill="#f4d36a" stroke="#8a6a1a"/>`).join('')}`;
 /* schilderijen boven de deuren */
 s+=frame(['lou2','lou3'],20,60,70,56,.2)+frame(['st_l6','lou1'],310,60,70,56,.3);
 /* alkoof met hemelbed */
 s+=`<rect x="110" y="60" width="180" height="280" fill="url(#${b})"/><path d="M100 60 h200 v26 q-100 30 -200 0z" fill="#a81a1a" stroke="url(#${g})" stroke-width="4"/>`;
 s+=`<g transform="translate(200 56)">${[-70,-35,0,35,70].map(dx=>`<g transform="translate(${dx} 0)"><g class="vg-sway"><path d="M0 0 q-10 -20 0 -34 q10 14 0 34z" fill="#fff"/></g></g>`).join('')}</g>`;
 s+=`<path d="M110 90 q-24 120 0 240 h18 q-14 -120 0 -240z M290 90 q24 120 0 240 h-18 q14 -120 0 -240z" fill="#a81a1a" stroke="#d8a83a" stroke-width="2"/>`;
 s+=`<rect x="138" y="230" width="124" height="80" rx="6" fill="url(#${b})"/><rect x="138" y="222" width="124" height="22" rx="10" fill="#fbf6ea"/><rect x="146" y="214" width="48" height="16" rx="8" fill="#fff"/><rect x="206" y="214" width="48" height="16" rx="8" fill="#fff"/><path d="M138 290 h124" stroke="url(#${g})" stroke-width="5"/>`;
 /* vloer: parket */
 s+=parquet(340,500,200);
 /* gouden balustrade */
 s+=`<rect x="20" y="360" width="360" height="8" fill="url(#${g})"/><rect x="20" y="404" width="360" height="8" fill="url(#${g})"/>${[...Array(19)].map((_,i)=>`<path d="M${30+i*19} 368 q-5 9 0 18 q5 9 0 18" stroke="#d8b040" stroke-width="5" fill="none"/>`).join('')}`;
 s+=chandelier(200,30,.9,0)+candle(40,320)+candle(360,320);
 s+=chair(70,470,90)+chair(345,470,90);
 return s; }

/* ---------- Gobelins-werkplaats ---------- */
function GOBELINS(){ const g=uid('gg'); let s=`<defs>${gilt(g)}</defs><rect width="400" height="500" fill="#d8ccb0"/><rect width="400" height="30" fill="#8a6a4a"/>`;
 for(let i=0;i<4;i++) s+=`<rect x="${20+i*100}" y="50" width="60" height="120" rx="30" fill="#cfe2ee" stroke="#6a4a2a" stroke-width="5"/><path d="M${50+i*100} 50 V170 M${20+i*100} 110 H${80+i*100}" stroke="#6a4a2a" stroke-width="3"/>`;
 s+=beams([`M20 60 L80 60 L180 340 L60 340z`,`M220 60 L280 60 L360 340 L250 340z`]);
 /* hoogschering-getouwen met wandtapijt in wording */
 [[100,'st_l4'],[300,'lou3']].forEach(([cx,k],i)=>{ s+=`<g transform="translate(${cx} 160)"><rect x="-82" y="0" width="12" height="200" fill="#5a3a1e"/><rect x="70" y="0" width="12" height="200" fill="#5a3a1e"/><rect x="-86" y="-6" width="172" height="12" rx="6" fill="#6a4a2a"/><rect x="-86" y="192" width="172" height="12" rx="6" fill="#6a4a2a"/>${[...Array(30)].map((_,j)=>`<path d="M${-68+j*4.6} 6 V192" stroke="#efe4cc" stroke-width=".8"/>`).join('')}<clipPath id="${g}k${i}"><rect x="-70" y="${110}" width="140" height="82"/></clipPath><image href="${ART(k)}" x="-70" y="30" width="140" height="162" preserveAspectRatio="xMidYMid slice" clip-path="url(#${g}k${i})"/><rect x="-70" y="104" width="140" height="6" fill="#c8a040"/></g>`;
  s+=`<g transform="translate(${cx-20} 270)"><g class="vg-fly" style="--dx:40px;--dy:0px;--t:1.6s;--d:${i*.5}s"><ellipse rx="7" ry="4" fill="${i?'#2a5aa8':'#c83a3a'}"/></g></g>`; });
 /* garenrekken */
 s+=`<g transform="translate(200 120)">${[...Array(12)].map((_,j)=>`<circle cx="${-30+(j%4)*20}" cy="${Math.floor(j/4)*16}" r="7" fill="${['#c83a3a','#2a5aa8','#e8c34a','#3a8a4a','#8a2a6a','#f08a2a'][j%6]}"/>`).join('')}</g>`;
 s+=`<rect y="360" width="400" height="140" fill="#8a7a62"/>${[...Array(10)].map((_,i)=>`<path d="M${i*44} 500 L${150+i*11} 360" stroke="#6a5a42" stroke-width="2"/>`).join('')}${[0,1,2,3].map(k=>`<path d="M0 ${380+k*k*9} H400" stroke="#6a5a42" stroke-width="1.5"/>`).join('')}`;
 s+=table(200,400,130)+chair(330,480,80);
 return s; }

/* ---------- Bouwplaats Louvre (Bernini) ---------- */
function LOUVRE(){ let s=`${sky('#a8c4e0','#f0ece0')}`;
 s+=`<g class="vg-across" style="--t:40s;--d:-12s"><ellipse cx="80" cy="80" rx="60" ry="16" fill="#fff" opacity=".9"/></g><g class="vg-across" style="--t:52s;--d:-30s"><ellipse cx="300" cy="60" rx="80" ry="18" fill="#fff" opacity=".85"/></g>`;
 s+=`<path d="M0 230 L20 210 L40 230 L60 200 L80 230 L120 220 L130 180 L140 220 L400 220 V260 H0z" fill="#9a8e80"/><path d="M128 180 l2 -30 l2 30z" fill="#7a6e60"/>`;
 s+=`<rect x="20" y="160" width="360" height="120" fill="#e6dcc6"/>${[...Array(14)].map((_,i)=>`<rect x="${32+i*25}" y="176" width="12" height="70" fill="#d8cdb4" stroke="#b8ac94"/>`).join('')}<path d="M20 160 h360 v-14 h-360z" fill="#cfc4ac"/>`;
 s+=`<path d="M140 160 q60 -50 120 0z" fill="#d8cdb4"/>`;
 for(let i=0;i<6;i++) s+=`<path d="M${30+i*66} 280 V120" stroke="#6a4a2a" stroke-width="4"/>`; s+=`<path d="M30 200 H360 M30 140 H360" stroke="#6a4a2a" stroke-width="4"/>`;
 s+=`<g transform="translate(350 140)"><circle r="34" fill="none" stroke="#5a3a1e" stroke-width="6"/>${[0,45,90,135].map(a=>`<path transform="rotate(${a})" d="M-34 0 H34" stroke="#5a3a1e" stroke-width="3"/>`).join('')}<path d="M0 0 L-60 -90" stroke="#5a3a1e" stroke-width="6"/><path d="M-60 -90 V20" stroke="#3a2a1a" stroke-width="2"/><g class="vg-bob"><rect x="-70" y="10" width="20" height="14" fill="#d8cdb4"/></g></g>`;
 s+=`<g transform="translate(110 110)">${fig(W('#6a5a3a',{name:'steenhouwer',hat:'cap'}),0,0,60,'vg-bob',.3)}</g><g transform="translate(250 112)">${fig(W('#5a4a2a',{name:'metselaar'}),0,0,56,'',.5)}</g>`;
 s+=`<path d="M0 300 H400 V330 H0z" fill="#5a8ab8"/>`+G.boat(312,16)+`<rect y="330" width="400" height="170" fill="#b8a888"/>${[...Array(12)].map((_,i)=>`<path d="M${i*40} 500 L${150+i*9} 330" stroke="#9a8a6a" stroke-width="1.5"/>`).join('')}`;
 s+=`<g transform="translate(200 360)"><g class="c9-in" style="animation-delay:.6s"><rect x="-64" y="-6" width="128" height="74" fill="#fbf6ea" stroke="#8a7a5a" stroke-width="2"/><path d="M-56 50 H56 M-56 50 V20 Q-30 2 0 14 Q30 2 56 20 V50" fill="none" stroke="#3a2a1a" stroke-width="2"/>${[...Array(9)].map((_,i)=>`<path d="M${-48+i*12} 50 V${26-Math.abs(i-4)*1.5}" stroke="#3a2a1a" stroke-width="1.2"/>`).join('')}<ellipse cx="0" cy="14" rx="12" ry="8" fill="none" stroke="#3a2a1a" stroke-width="1.5"/></g></g>`;
 return s; }


/* ---------- De tuinen van Versailles ---------- */
function GARDEN(o){ o=o||{}; let s=`${sky('#8ab8e0','#f4f0e0')}`;
 s+=`<g class="vg-across" style="--t:44s;--d:-10s"><ellipse cx="80" cy="60" rx="60" ry="14" fill="#fff" opacity=".9"/></g><g class="vg-across" style="--t:60s;--d:-34s"><ellipse cx="300" cy="44" rx="80" ry="16" fill="#fff" opacity=".85"/></g>`;
 /* het paleis aan de horizon */
 s+=`<g transform="translate(200 170)"><rect x="-190" y="-34" width="380" height="34" fill="#e8dcc0"/><rect x="-60" y="-50" width="120" height="50" fill="#efe4c8"/>${[...Array(26)].map((_,i)=>`<rect x="${-184+i*14.4}" y="-28" width="7" height="14" fill="#9ab0c0"/>`).join('')}<path d="M-190 -34 h380" stroke="#b8a888" stroke-width="2"/>${[...Array(30)].map((_,i)=>`<rect x="${-188+i*12.6}" y="-40" width="5" height="6" fill="#c8b890"/>`).join('')}</g>`;
 /* bosketten links en rechts */
 s+=`<path d="M0 170 Q60 150 120 172 L120 210 L0 240z" fill="#2a5a2a"/><path d="M400 170 Q340 150 280 172 L280 210 L400 240z" fill="#2a5a2a"/>`;
 for(let i=0;i<7;i++){ const t=i/6; s+=`<path d="M${L(150,0,t)} ${L(178,330,t)} l${L(4,14,t)} -${L(16,60,t)} l${L(4,14,t)} ${L(16,60,t)}z" fill="#1e4a24"/><path d="M${L(250,400,t)} ${L(178,330,t)} l-${L(4,14,t)} -${L(16,60,t)} l-${L(4,14,t)} ${L(16,60,t)}z" fill="#1e4a24"/>`; }
 /* parterres en grindpad */
 s+=`<path d="M0 240 L150 178 L250 178 L400 240 V500 H0z" fill="#6a9a4a"/><path d="M170 178 L230 178 L330 500 L70 500z" fill="#e4d6b4"/>`;
 [[-1,1],[1,1]].forEach(([sd])=>{ for(let k=0;k<3;k++){ const y0=200+k*k*30+k*30, y1=y0+20+k*16; const xa=200+sd*(40+k*30), xb=200+sd*(120+k*80); s+=`<path d="M${xa} ${y0} L${xb} ${y0} L${xb+sd*20} ${y1} L${xa+sd*6} ${y1}z" fill="#4a7a3a" stroke="#2a5a2a" stroke-width="2"/><path d="M${(xa+xb)/2-10*sd} ${y0+5} q${10*sd} 8 ${20*sd} 0 q${10*sd} 8 ${20*sd} 0" stroke="#c84a4a" stroke-width="2" fill="none"/>`; } });
 /* Latonafontein met springende stralen */
 s+=`<ellipse cx="200" cy="262" rx="70" ry="16" fill="#5a8ab8" stroke="#d8d0c0" stroke-width="4"/><path d="M188 262 v-26 h24 v26z" fill="#e0c060"/><circle cx="200" cy="230" r="7" fill="#e0c060"/>${[-50,-30,-10,10,30,50].map((dx,i)=>`<g transform="translate(${200+dx} 260)"><path class="vg-pulse" style="animation-delay:-${i*.25}s" d="M0 0 q${-dx/5} -26 ${-dx/2.5} -30" stroke="#cfe8f8" stroke-width="3" fill="none" opacity=".9"/></g>`).join('')}<g transform="translate(200 230)"><path class="vg-pulse" d="M0 0 q-3 -40 0 -60 q3 20 0 60z" fill="#cfe8f8" opacity=".85"/></g>`;
 s+=orange(110,330,1)+orange(290,330,1)+statue(60,300,.8)+statue(340,300,.8);
 s+=`<g opacity=".9">${walkers(3,240,['#8a2a4a','#2a4a8a','#c8a83a']).replace(/translate\(([-\d.]+) 240\)/g,(m,x)=>`translate(${x} 240) scale(.5)`)}</g>`;
 return s; }

const T={
 galerie:()=>`${GALLERY()}${fig(E('courtier','happy'),110,330,120,'',.3)}${fig(Object.assign(S('saskia'),{name:'hofdame',coat:'#6a2a5a',coatSh:'#4a1a3a'}),160,334,116,'vg-bob',.4)}${fig(E('courtier','proud'),300,330,120,'',.5)}${table(250,430,120)}${chip('De Spiegelzaal, 1682',200,404,.5)}`,
 galerie2:()=>`${GALLERY({backArt:['lou3','st_l2']})}${fig(E('louis','proud'),200,300,160,'',.2)}${fig(E('courtier'),80,340,110,'vg-bob',.4)}${fig(E('courtier'),330,344,104,'vg-bob',.5)}${chip('Franse spiegels, geen Venetiaanse',200,404,.5)}`,
 siam:()=>`${GALLERY()}${[0,1,2].map(i=>`${fig(W('#c8a83a',{name:'gezant uit Siam'}),80+i*55,336,112,'vg-bob',.2+i*.2)}<g transform="translate(${80+i*55} 336)"><path d="M-12 4 L0 -26 L12 4z" fill="#f4ecd8" stroke="#c8a83a"/></g>`).join('')}${fig(E('louis','proud'),320,310,150,'',.4)}<g transform="translate(150 450)"><g class="vg-bob"><rect x="-22" y="-14" width="44" height="28" rx="4" fill="#a8322a" stroke="#e8c34a" stroke-width="2"/></g></g>${chip('De gezanten uit Siam, 1686',200,404,.5)}`,
 gobelins:()=>`${GOBELINS()}${fig(W('#5a4a3a',{name:'wever'}),100,300,100,'vg-bob',.3)}${fig(W('#3a4a5a',{name:'wever'}),300,300,100,'vg-bob',.5)}${fig(E('colbert','proud'),200,240,140,'',.2)}${chip('De Gobelins: alles uit Frankrijk',200,404,.5)}`,
 lever0:()=>`${CHAMBRE()}${fig(E('louis'),200,190,110,'',.2)}${fig(E('courtier','happy'),60,300,130,'',.3)}${fig(E('courtier'),340,300,130,'',.4)}${chip('De lever, 8 uur ’s ochtends',200,470,.5)}`,
 lever:()=>`${CHAMBRE()}${fig(E('louis','proud'),200,190,110,'',.2)}${fig(E('courtier','happy'),320,290,140,'',.3)}<g transform="translate(300 360)"><g class="vg-bob"><path d="M-20 -20 h40 l6 14 h-12 v26 h-28 v-26 h-12z" fill="#fbf6ea" stroke="#a8946a"/></g></g>${fig(E('courtier'),70,300,128,'vg-bob',.4)}${chip('Het hemd van de koning',200,470,.5)}`,

 garden:()=>`${GARDEN()}<g class="vg-wr" style="--d:.2s">${fig(E('louis','proud'),90,300,150,'vg-bob',.2)}<g transform="translate(60 380)"><rect x="-14" y="-18" width="28" height="36" fill="#fbf6ea" stroke="#8a7a5a"/><path d="M-8 -8 h16 M-8 0 h16 M-8 8 h12" stroke="#6a4a2a"/></g>${fig(E('courtier','happy'),30,316,134,'vg-bob',.3)}</g>${fig(E('courtier'),300,320,130,'vg-bob',.5)}${fig(Object.assign(S('saskia'),{name:'hofdame',coat:'#6a2a5a'}),350,324,126,'vg-bob',.6)}${chip('De tuinen van Le Nôtre',200,470,.5)}`,
 apollo2:()=>`${GARDEN()}${fig(E('louis','proud'),330,300,150,'',.3)}${chip('De Apollofontein',200,470,.5)}`,
 dying:()=>`${CHAMBRE()}<g transform="translate(176 206)"><circle r="16" fill="#f0d4c0"/><path d="M-18 -4 q18 -22 36 0" fill="#e8e4dc"/><path d="M-7 2 q3 2 6 0 M3 2 q3 2 6 0" stroke="#6a4a3a" fill="none"/></g>${fig(Object.assign(S('saskia'),{name:'Madame de Maintenon',coat:'#1a1a2a',emo:'sad'}),60,300,130,'',.2)}${fig(E('courtier','sad'),340,296,134,'',.3)}${fig(W('#2a2a2a',{name:'arts',emo:'sad'}),290,300,128,'',.4)}${chip('Versailles, augustus 1715',200,470,.5)}`,
 lastwords2:()=>`${CHAMBRE()}<g transform="translate(176 206)"><circle r="16" fill="#f0d4c0"/><path d="M-18 -4 q18 -22 36 0" fill="#e8e4dc"/></g>${fig(Object.assign(S('louiskid'),{name:'Lodewijk XV (5 jaar)'}),250,330,90,'',.2)}${fig(Object.assign(S('saskia'),{name:'gouvernante',coat:'#3a2a4a',emo:'sad'}),320,296,134,'',.3)}${fig(E('courtier','sad'),60,300,130,'',.4)}${chip('1 september 1715',200,470,.5)}`,
 treaty2:()=>`${GALLERY()}<g transform="translate(200 380)"><rect x="-110" y="0" width="220" height="12" fill="#5a3a1e"/><rect x="-110" y="0" width="220" height="40" fill="#2a4a2a" opacity=".9"/><rect x="-26" y="-6" width="52" height="8" fill="#fbf6ea"/></g>${[0,1,2].map(i=>fig(W(['#2a2a2a','#3a3a3a','#1a1a2a'][i],{name:'diplomaat',hat:'tophat'}),140+i*60,290,110,'',.2+i*.2)).join('')}${fig(E('laura','happy'),50,320,130,'',.5)}${chip('Versailles, 28 juni 1919',200,470,.5)}`,
 bernini:()=>`${LOUVRE()}${fig(E('bernini','proud'),110,300,150,'',.2)}${fig(E('louis'),300,300,150,'',.3)}${say('Een paleis als een theater!',110,276,1.2,3)}${chip('Het Louvre, Parijs, 1665',200,470,.5)}`
};
const MAP={'louis|2|0':'vgv2:galerie','louis|2|2':'vgv2:galerie2','louis|2|3':'vgv2:siam','louis|2|6':'vgv2:gobelins','louis|3|0':'vgv2:lever0','louis|3|1':'vgv2:lever','louis|1|7':'vgv2:bernini','louis|3|3':'vgv2:garden','louis|3|4':'vgv2:apollo2','louis|4|0':'vgv2:dying','louis|4|4':'vgv2:lastwords2','louis|4|6':'vgv2:treaty2'};
__VGREG('louis','vgv2',T,MAP);
}catch(e){ console.warn('vg2',e); } })();
