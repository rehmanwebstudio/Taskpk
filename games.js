const D=[[-1,0],[0,1],[1,0],[0,-1]];
const U=40;
const rnd=a=>Math.floor(Math.random()*a);
const px=c=>c*U+U/2;
const PAL={R:'#D8433B',P:'#E7599A',Y:'#F2B01E',B:'#3A7BD5',G:'#2E9D5B',K:'#3B3B4A',O:'#F07F2B',V:'#7B5CD6',S:'#EBA27E',N:'#8B5A3C'};
const SMALL=[
['Star',["...YY...","...YY...","YYYYYYYY",".YYYYYY.","..YYYY..","..YYYY..",".YY..YY.",".Y....Y."]],
['Smiley',["..YYYY..",".YYYYYY.","YKKYYKKY","YYYYYYYY","YYYYYYYY","YKYYYYKY",".YKKKKY.","..YYYY.."]],
['Heart',[".RR..RR.","RRRRRRRR","RRRRRRRR","RRRRRRRR",".RRRRRR.","..RRRR..","...RR...","........"]]];
const BIG=[
['Smiley',["....YYYY....","..YYYYYYYY..",".YYYYYYYYYY.","YYYKKYYKKYYY","YYYKKYYKKYYY","YYYYYYYYYYYY","YYYYYYYYYYYY","YYKYYYYYYKYY","YYYKKKKKKYYY",".YYYYYYYYYY.","..YYYYYYYY..","....YYYY...."]],
['Heart',["............",".RRRR..RRRR.","RRRRRRRRRRRR","RRPPRRRRRRRR","RRPRRRRRRRRR","RRRRRRRRRRRR",".RRRRRRRRRR.","..RRRRRRRR..","...RRRRRR...","....RRRR....",".....RR.....","............"]],
['Flower',["....PP.PP...","...PPPPPPP..","...PPYYYPP..","..PPPYYYPPP.","...PPYYYPP..","...PPPPPPP..","....PP.PP...",".....GG.....",".....GG.....","..GG.GG.GG..","...GGGGGG...",".....GG....."]],
['Star',[".....YY.....",".....YY.....","....YYYY....","YYYYYYYYYYYY",".YYYYYYYYYY.","..YYYOOYYY..","...YYOOYY...","..YYYYYYYY..","..YYYYYYYY..",".YYYY..YYYY.",".YY......YY.","............"]],
['Cat',[".OO......OO.",".OOO....OOO.",".OOOOOOOOOO.",".OOOOOOOOOO.","OOKKOOOOKKOO","OOKKOOOOKKOO","OOOOOPPOOOOO","OOOOOOOOOOOO",".OOKOOOOKOO.",".OOOKKKKOOO.","..OOOOOOOO..","...OOOOOO..."]],
['Girl',["..PPP..PPP..","...PPPPPP...","..NNNNNNNN..",".NNNNNNNNNN.",".NNSSSSSSNN.",".NSSSSSSSSN.",".NSKKSSKKSN.",".NSSSSSSSSN.",".NSSRRRRSSN.",".NNSSSSSSNN.","..NNSSSSNN..","...NNNNNN..."]]];
function solvable(n,arrows){
  const occ=Array.from({length:n},()=>Array(n).fill(-1));
  arrows.forEach((a,i)=>a.cells.forEach(([y,x])=>occ[y][x]=i));
  const gone=new Set();let prog=true;
  const clear=i=>{const a=arrows[i],h=a.cells[a.cells.length-1];let r=h[0]+D[a.dir][0],c=h[1]+D[a.dir][1];
    while(r>=0&&r<n&&c>=0&&c<n){if(occ[r][c]>=0&&occ[r][c]!==i)return false;r+=D[a.dir][0];c+=D[a.dir][1]}return true};
  while(gone.size<arrows.length&&prog){prog=false;for(let i=0;i<arrows.length;i++){if(!gone.has(i)&&clear(i)){gone.add(i);arrows[i].cells.forEach(([y,x])=>occ[y][x]=-1);prog=true}}}
  return gone.size===arrows.length;
}
function genLevel(level){
  const pick=level<=3?SMALL[level-1]:BIG[(level-4)%BIG.length];
  const name=pick[0],art=pick[1],n=art.length;
  const occ=Array.from({length:n},()=>Array(n).fill(-1));
  const ch=(r,c)=>art[r][c];
  const depth=(r,c)=>Math.min(r,c,n-1-r,n-1-c);
  const all=[];for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(ch(r,c)!=='.')all.push([r,c]);
  const arrows=[],rays=[];
  const maxL=Math.min(3+Math.floor(level/3),6);
  const K=Math.min(1+level,12);
  let fails=0;
  while(fails<400){
    let best=null,bs=-1;
    for(let k=0;k<K;k++){
      const free=all.filter(([r,c])=>occ[r][c]<0);
      if(!free.length)break;
      let st,bd=-1;for(let t=0;t<4;t++){const q=free[rnd(free.length)];const d=depth(q[0],q[1])+Math.random()*1.5;if(d>bd){bd=d;st=q}}
      const L=2+rnd(maxL-1);
      let r=st[0],c=st[1];const cells=[[r,c]],used=new Set([r+','+c]);
      for(let i=1;i<L;i++){
        const o=[];
        for(let d=0;d<4;d++){const rr=r+D[d][0],cc=c+D[d][1];if(rr>=0&&rr<n&&cc>=0&&cc<n&&occ[rr][cc]<0&&!used.has(rr+','+cc)&&ch(rr,cc)===ch(st[0],st[1]))o.push(d)}
        if(!o.length)break;
        const d=o[rnd(o.length)];r+=D[d][0];c+=D[d][1];cells.push([r,c]);used.add(r+','+c)}
      if(cells.length<2)continue;
      const a=cells[cells.length-2],b=cells[cells.length-1];
      const dr=b[0]-a[0],dc=b[1]-a[1];const dir=D.findIndex(x=>x[0]===dr&&x[1]===dc);
      const ray=[];let rr=b[0]+dr,cc=b[1]+dc,ok=true;
      while(rr>=0&&rr<n&&cc>=0&&cc<n){if(occ[rr][cc]>=0||used.has(rr+','+cc)){ok=false;break}ray.push(rr+','+cc);rr+=dr;cc+=dc}
      if(!ok)continue;
      let sc=Math.random();rays.forEach(rs=>{for(const key of used){if(rs.has(key)){sc++;break}}});
      if(sc>bs){bs=sc;best={cells,dir,ray,keys:used}}
    }
    if(!best){fails++;continue}
    const id=arrows.length;best.cells.forEach(([y,x])=>occ[y][x]=id);rays.push(new Set(best.ray));
    arrows.push({cells:best.cells,dir:best.dir,col:PAL[ch(best.cells[0][0],best.cells[0][1])],gone:false});
  }
  let changed=true,guard=0;
  while(changed&&guard++<6){changed=false;
    for(let i=0;i<arrows.length;i++){const a=arrows[i];
      for(let t=0;t<3;t++){
        const tl=a.cells[0],o=[];
        for(let d=0;d<4;d++){const rr=tl[0]+D[d][0],cc=tl[1]+D[d][1];if(rr>=0&&rr<n&&cc>=0&&cc<n&&occ[rr][cc]<0&&ch(rr,cc)===ch(tl[0],tl[1]))o.push([rr,cc])}
        if(!o.length)break;
        const p=o[rnd(o.length)];
        a.cells.unshift(p);occ[p[0]][p[1]]=i;
        if(solvable(n,arrows))changed=true;else{a.cells.shift();occ[p[0]][p[1]]=-1;break}
      }}}
  return {n,occ,arrows,art,name};
}
function headPts(x,y,dx,dy){
  return (x+dx*18)+','+(y+dy*18)+' '+(x-dx*2-dy*10)+','+(y-dy*2+dx*10)+' '+(x-dx*2+dy*10)+','+(y-dy*2-dx*10);
}

const GAMES=[['arrow','Arrows','Slide the arrows out and reveal the picture'],['memory','Memory Match','Find all the matching pairs'],['simon','Color Memory','Watch the colors, then repeat them'],['lights','Lights Out','Turn every light off'],['slide','Slide Puzzle','Put the numbers in order']];
let G=null;
async function game(){
  const {data,error}=await sb.rpc('game_info');
  if(error){V.innerHTML='<div class="card"><b>Games</b><p>'+esc(error.message)+'</p></div>';return}
  const inf={};(data||[]).forEach(x=>inf[x.game]=x);
  V.innerHTML=GAMES.map(([id,name,desc])=>{const i=inf[id]||{level:1,played:0,limit:10,reward:0};
    return `<div class="card"><b>${name}</b> <span class="tag">Level ${i.level}</span><p>${desc}</p><p>Today ${i.played}/${i.limit} &middot; Reward $${Number(i.reward)} per level</p><button onclick="gStart('${id}')">Play</button></div>`}).join('');
}
async function gStart(g){
  const {data,error}=await sb.rpc('game_start',{g});
  if(error){V.innerHTML='<div class="card"><b>Game</b><p>'+esc(error.message)+'</p><button onclick="game()">All games</button></div>';return}
  G={game:g,sid:data.session,level:data.level,played:data.played,limit:data.limit,lives:null,busy:false,over:false,extra:''};
  const nm=GAMES.find(x=>x[0]===g)[1];
  V.innerHTML=`<div class="card" style="padding:12px">
  <div style="display:flex;justify-content:space-between;align-items:center;font-size:14px;color:var(--mut)"><b style="color:var(--ink)">${nm}</b><span>Level <b id="gv" style="color:var(--ink)"></b></span><span id="gf"></span><span>Today <b id="gt" style="color:var(--ink)"></b></span><span id="gh"></span></div>
  <div id="gb" style="background:var(--bg);border-radius:12px;padding:6px;margin-top:10px"></div>
  <p id="gm" style="min-height:24px"></p><div id="gx" class="row"></div></div><div id="gad" style="margin-top:12px"></div>
  <button class="link" onclick="game()">All games</button>`;
  ({arrow:aInit,memory:memInit,simon:simInit,lights:litInit,slide:sldInit})[g]();
  gStats();gAd();
}
function gAd(){
  if(!ADS.nativeSrc||!ADS.nativeId)return;
  const box=$('#gad');box.innerHTML='<div id="'+ADS.nativeId+'"></div>';
  const s=document.createElement('script');s.async=true;s.setAttribute('data-cfasync','false');s.src=ADS.nativeSrc;box.appendChild(s);
}
function gNext(){
  const lv=ADS.smartlinkLevels||[2,4,6,8,10];
  if(ADS.smartlink&&lv.includes(G.level))window.open(ADS.smartlink,'_blank','noopener');
  gStart(G.game);
}
function gStats(){
  if(!$('#gv'))return;
  $('#gv').textContent=G.level;$('#gt').textContent=G.played+'/'+G.limit;$('#gf').textContent=G.extra||'';
  $('#gh').innerHTML=G.lives==null?'':[0,1,2].map(i=>`<span style="color:#E24B4A;opacity:${i<G.lives?1:.2};font-size:22px">&#9829;</span>`).join('');
}
function gMsg(t,btn,kind){
  if(!$('#gm'))return;
  $('#gm').textContent=t;
  const f={next:'gNext()',again:'gStart(G.game)',lobby:'game()'}[kind||'again'];
  $('#gx').innerHTML=btn?`<button onclick="${f}">${btn}</button>`:'';
}
async function gWin(label){
  G.busy=true;
  gMsg('Level cleared. Saving your reward...');
  for(let k=0;k<6;k++){
    const {data,error}=await sb.rpc('game_finish',{sid:G.sid,lives:G.lives==null?3:G.lives});
    if(!error){G.played++;gStats();gMsg('Level '+G.level+' cleared'+(label?': '+label:'')+'! You earned $'+Number(data.reward)+'.','Next level','next');return}
    if(/fast/i.test(error.message)){await new Promise(r=>setTimeout(r,2000));continue}
    gMsg(error.message,'All games','lobby');return;
  }
  gMsg('Could not save the result. Try again.','All games','lobby');
}

/* ---- Game 1: Arrows ---- */
function aInit(){
  const L=genLevel(G.level);
  Object.assign(G,{n:L.n,occ:L.occ,arrows:L.arrows,art:L.art,name:L.name,left:L.arrows.length,lives:3,extra:'Left '+L.arrows.length});
  gDraw();gMsg('Tap an arrow to slide it out. You have 3 lives.');
}
function gDraw(){
  const W=G.n*U;
  let s='<svg viewBox="0 0 '+W+' '+W+'" style="width:100%;height:auto;display:block;touch-action:manipulation">';
  s+='<g id="gg" style="opacity:.16;transition:opacity .9s">';
  for(let r=0;r<G.n;r++)for(let c=0;c<G.n;c++)if(G.art[r][c]!=='.')s+='<rect x="'+(c*U+3)+'" y="'+(r*U+3)+'" width="'+(U-6)+'" height="'+(U-6)+'" rx="8" fill="'+PAL[G.art[r][c]]+'"/>';
  s+='</g>';
  G.arrows.forEach((a,i)=>{
    const pts=a.cells.map(([y,x])=>px(x)+','+px(y)).join(' ');
    const h=a.cells[a.cells.length-1];
    s+='<g id="ga'+i+'" style="color:'+a.col+';cursor:pointer;transition:transform .12s"><polyline id="gl'+i+'" points="'+pts+'" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><polygon id="gp'+i+'" points="'+headPts(px(h[1]),px(h[0]),D[a.dir][1],D[a.dir][0])+'" fill="currentColor"/><polyline points="'+pts+'" fill="none" stroke="transparent" pointer-events="stroke" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/></g>';
  });
  $('#gb').innerHTML=s+'</svg>';
  G.gg=$('#gg');
  G.arrows.forEach((a,i)=>{a.g=$('#ga'+i);a.line=$('#gl'+i);a.head=$('#gp'+i);a.g.addEventListener('click',()=>gTap(i))});
}
function gFlash(a,dx,dy){
  a.g.style.color='#E24B4A';a.g.style.transform='translate('+dx*5+'px,'+dy*5+'px)';
  setTimeout(()=>{a.g.style.transform=''},130);
  setTimeout(()=>{a.g.style.color=a.col},450);
}
function gSlide(a,done){
  const pts=a.cells.map(([y,x])=>[px(x),px(y)]);
  const dy=D[a.dir][0],dx=D[a.dir][1],h=pts[pts.length-1];
  let ls=0;for(let i=1;i<pts.length;i++)ls+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
  const W=G.n*U;
  const toEdge=dx>0?W-h[0]:dx<0?h[0]:dy>0?W-h[1]:h[1];
  const E=toEdge+ls+10;
  const full=pts.concat([[h[0]+dx*E,h[1]+dy*E]]);
  const cum=[0];for(let i=1;i<full.length;i++)cum.push(cum[i-1]+Math.hypot(full[i][0]-full[i-1][0],full[i][1]-full[i-1][1]));
  const at=d=>{d=Math.max(0,Math.min(cum[cum.length-1],d));let i=1;while(i<cum.length-1&&cum[i]<d)i++;const t=(d-cum[i-1])/((cum[i]-cum[i-1])||1);return [full[i-1][0]+(full[i][0]-full[i-1][0])*t,full[i-1][1]+(full[i][1]-full[i-1][1])*t]};
  const t0=performance.now(),dur=250+E*2.2;
  function step(now){
    const t=Math.min(1,(now-t0)/dur),sp=E*t*t;
    const st=at(sp),en=at(sp+ls),p=[st];
    for(let i=1;i<cum.length;i++)if(cum[i]>sp&&cum[i]<sp+ls)p.push(full[i]);
    p.push(en);
    a.line.setAttribute('points',p.map(q=>q[0]+','+q[1]).join(' '));
    const pv=p[p.length-2];let vx=en[0]-pv[0],vy=en[1]-pv[1];const m=Math.hypot(vx,vy);
    if(m>0.01){vx/=m;vy/=m}else{vx=dx;vy=dy}
    a.head.setAttribute('points',headPts(en[0],en[1],vx,vy));
    if(t<1)requestAnimationFrame(step);else{a.g.remove();done()}
  }
  requestAnimationFrame(step);
}
function gTap(i){
  if(G.busy||G.over)return;
  const a=G.arrows[i];if(a.gone)return;
  const h=a.cells[a.cells.length-1],dy=D[a.dir][0],dx=D[a.dir][1];
  let rr=h[0]+dy,cc=h[1]+dx,blk=-1;
  while(rr>=0&&rr<G.n&&cc>=0&&cc<G.n){if(G.occ[rr][cc]>=0&&G.occ[rr][cc]!==i){blk=G.occ[rr][cc];break}rr+=dy;cc+=dx}
  if(blk>=0){
    G.lives--;gStats();gFlash(a,dx,dy);gFlash(G.arrows[blk],0,0);
    if(G.lives<=0){G.over=true;gMsg('Out of lives. Try this level again.','Try again','again')}
    else gMsg('Blocked. Clear the arrow in front first.');
    return;
  }
  a.gone=true;a.cells.forEach(([y,x])=>G.occ[y][x]=-1);G.left--;G.extra='Left '+G.left;gStats();
  a.g.style.pointerEvents='none';
  if(G.left===0){G.busy=true;gSlide(a,()=>{G.gg.style.opacity=1;gWin(G.name)})}else{gSlide(a,()=>{});gMsg('Nice. Keep going.')}
}

/* ---- Game 2: Memory Match ---- */
const SYM=['\u2605','\u2665','\u2666','\u2663','\u2660','\u25CF','\u25A0','\u25B2','\u25C6','\u273F','\u271A','\u266A','\u263E','\u2716','\u2756','\u25D0','\u25BC','\u25C0'];
const SCOL=['#D8433B','#2E9D5B','#3A7BD5','#F2B01E','#7B5CD6','#E7599A','#F07F2B','#2BB5C0','#8B5A3C'];
function memInit(){
  const P=[2,3,4,6,8,10,12,15,18][Math.min(G.level-1,8)];
  const cards=[];for(let i=0;i<P;i++)cards.push(i,i);
  for(let i=cards.length-1;i>0;i--){const j=rnd(i+1);[cards[i],cards[j]]=[cards[j],cards[i]]}
  const cols={4:2,6:3,8:4,12:4,16:4,20:4,24:4,30:5,36:6}[cards.length];
  Object.assign(G,{cards,open:[],done:new Set(),moves:0,extra:'Moves 0'});
  $('#gb').innerHTML='<div style="display:grid;grid-template-columns:repeat('+cols+',1fr);gap:8px">'+cards.map((v,i)=>'<div id="mc'+i+'" style="aspect-ratio:1;border-radius:10px;background:#0b6e4f;color:#fff;display:flex;align-items:center;justify-content:center;font-size:28px;cursor:pointer;user-select:none">?</div>').join('')+'</div>';
  cards.forEach((v,i)=>$('#mc'+i).addEventListener('click',()=>memTap(i)));
  gMsg('Find the matching pairs.');
}
function memShow(i,on){
  const e=$('#mc'+i);if(!e)return;const v=G.cards[i];
  if(on){e.textContent=SYM[v];e.style.background='#fff';e.style.color=SCOL[v%SCOL.length];e.style.border='2px solid '+SCOL[v%SCOL.length]}
  else{e.textContent='?';e.style.background='#0b6e4f';e.style.color='#fff';e.style.border='none'}
}
function memTap(i){
  if(G.busy||G.over||G.done.has(i)||G.open.includes(i))return;
  memShow(i,true);G.open.push(i);
  if(G.open.length<2)return;
  G.moves++;G.extra='Moves '+G.moves;gStats();
  const [a,b]=G.open,my=G;
  if(G.cards[a]===G.cards[b]){G.done.add(a);G.done.add(b);G.open=[];if(G.done.size===G.cards.length)gWin('all pairs found')}
  else{G.busy=true;setTimeout(()=>{if(G!==my)return;memShow(a,false);memShow(b,false);G.open=[];G.busy=false},650)}
}

/* ---- Game 3: Color Memory ---- */
function simInit(){
  const L=G.level,np=L<5?4:6;
  const cols=['#2E9D5B','#D8433B','#F2B01E','#3A7BD5','#7B5CD6','#F07F2B'].slice(0,np);
  const len=Math.min(L+2,20),seq=[];
  for(let i=0;i<len;i++)seq.push(rnd(np));
  Object.assign(G,{cols,seq,pos:0,lives:3,speed:Math.max(260,620-L*30),extra:'Step 0/'+len});
  $('#gb').innerHTML='<div style="display:grid;grid-template-columns:repeat('+(np===4?2:3)+',1fr);gap:10px">'+cols.map((c,i)=>'<div id="sp'+i+'" style="aspect-ratio:1;border-radius:14px;background:'+c+';opacity:.4;transition:opacity .12s,transform .12s;cursor:pointer"></div>').join('')+'</div>';
  cols.forEach((c,i)=>$('#sp'+i).addEventListener('click',()=>simTap(i)));
  simPlay();
}
function simLight(i,ms){
  return new Promise(r=>{const e=$('#sp'+i);if(!e)return r();e.style.opacity=1;e.style.transform='scale(.94)';
    setTimeout(()=>{e.style.opacity=.4;e.style.transform='';setTimeout(r,140)},ms)});
}
async function simPlay(){
  const my=G;
  my.busy=true;my.pos=0;my.extra='Step 0/'+my.seq.length;gStats();gMsg('Watch the colors...');
  await new Promise(r=>setTimeout(r,600));
  for(const i of my.seq){if(G!==my)return;await simLight(i,my.speed)}
  if(G!==my)return;
  my.busy=false;gMsg('Your turn. Repeat the colors.');
}
function simTap(i){
  if(G.busy||G.over)return;
  simLight(i,150);
  if(i===G.seq[G.pos]){
    G.pos++;G.extra='Step '+G.pos+'/'+G.seq.length;gStats();
    if(G.pos===G.seq.length)gWin('sequence complete');
  }else{
    G.lives--;G.busy=true;gStats();
    if(G.lives<=0){G.over=true;gMsg('Out of lives. Try this level again.','Try again','again')}
    else{gMsg('Wrong color. Watch again.');const my=G;setTimeout(()=>{if(G===my)simPlay()},900)}
  }
}

/* ---- Game 4: Lights Out ---- */
function litToggle(st,n,p){
  const r=Math.floor(p/n),c=p%n;
  [[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr,dc])=>{const rr=r+dr,cc=c+dc;if(rr>=0&&rr<n&&cc>=0&&cc<n)st[rr*n+cc]^=1});
}
function litInit(){
  const L=G.level,n=L<=2?3:L<=5?4:5;
  let st;
  do{
    st=Array(n*n).fill(0);
    const idx=[...Array(n*n).keys()].sort(()=>Math.random()-.5).slice(0,Math.min(2+L,n*n-1,14));
    idx.forEach(p=>litToggle(st,n,p));
  }while(st.every(v=>!v));
  Object.assign(G,{ln:n,ls:st,moves:0,extra:'Moves 0'});
  $('#gb').innerHTML='<div style="display:grid;grid-template-columns:repeat('+n+',1fr);gap:8px">'+st.map((v,i)=>'<div id="lc'+i+'" style="aspect-ratio:1;border-radius:10px;cursor:pointer;transition:background .15s"></div>').join('')+'</div>';
  st.forEach((v,i)=>$('#lc'+i).addEventListener('click',()=>litTap(i)));
  litPaint();gMsg('Tap a light. It flips itself and its neighbors. Turn every light off.');
}
function litPaint(){
  G.ls.forEach((v,i)=>{const e=$('#lc'+i);if(!e)return;e.style.background=v?'#F2B01E':'#3B3B4A';e.style.boxShadow=v?'0 0 12px #F2B01E':'none'});
}
function litTap(i){
  if(G.busy||G.over)return;
  litToggle(G.ls,G.ln,i);G.moves++;G.extra='Moves '+G.moves;gStats();litPaint();
  if(G.ls.every(v=>!v))gWin('all lights off');
}

/* ---- Game 5: Slide Puzzle ---- */
function sldInit(){
  const L=G.level,n=L<=3?3:4,moves=Math.min(n===3?6+L*4:20+L*8,160);
  let t;
  do{
    t=[...Array(n*n).keys()].map(v=>(v+1)%(n*n));
    let blank=n*n-1,prev=-1;
    for(let k=0;k<moves;k++){
      const r=Math.floor(blank/n),c=blank%n,opts=[];
      if(r>0)opts.push(blank-n);if(r<n-1)opts.push(blank+n);if(c>0)opts.push(blank-1);if(c<n-1)opts.push(blank+1);
      const o=opts.filter(x=>x!==prev),m=o[rnd(o.length)];
      t[blank]=t[m];t[m]=0;prev=blank;blank=m;
    }
  }while(t.every((v,i)=>v===(i+1)%(n*n)));
  Object.assign(G,{sn:n,st:t,moves:0,extra:'Moves 0'});
  $('#gb').innerHTML='<div style="display:grid;grid-template-columns:repeat('+n+',1fr);gap:8px">'+t.map((v,i)=>'<div id="st'+i+'" style="aspect-ratio:1;border-radius:10px;color:#fff;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:600;user-select:none"></div>').join('')+'</div>';
  t.forEach((v,i)=>$('#st'+i).addEventListener('click',()=>sldTap(i)));
  sldPaint();gMsg('Slide the tiles into order: 1, 2, 3 ... with the empty space last.');
}
function sldPaint(){
  G.st.forEach((v,i)=>{const e=$('#st'+i);if(!e)return;
    if(v){e.textContent=v;e.style.background='#0b6e4f';e.style.cursor='pointer'}
    else{e.textContent='';e.style.background='transparent';e.style.cursor='default'}});
}
function sldTap(i){
  if(G.busy||G.over)return;
  const n=G.sn,b=G.st.indexOf(0);
  if(Math.abs(Math.floor(i/n)-Math.floor(b/n))+Math.abs(i%n-b%n)!==1)return;
  G.st[b]=G.st[i];G.st[i]=0;G.moves++;G.extra='Moves '+G.moves;gStats();sldPaint();
  if(G.st.every((v,k)=>v===(k+1)%(n*n)))gWin('puzzle solved');
                                                      }
