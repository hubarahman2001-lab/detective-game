/* © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell. */
(function(){
'use strict';
var KEY='harbourfiles.v1',app=document.getElementById('app');
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var S=load();
function load(){try{var o=JSON.parse(localStorage.getItem(KEY));if(o&&o.stars)return o}catch(e){}return{stars:{},pins:{},notes:{},sound:true}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function ic(n,c){return '<svg class="ico '+(c||'')+'" aria-hidden="true"><use href="#i-'+n+'"/></svg>'}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
/* sound: earshot-made mp3 files in sounds/, WebAudio synth as fallback */
var ac;
var SF={tick:'paper',stamp:'stamp',ok:'ok',bad:'bad'},AU={};
function snd(k){if(!S.sound)return;try{if(SF[k]){var a=AU[k]||(AU[k]=new Audio('sounds/'+SF[k]+'.mp3'));a.currentTime=0;var pr=a.play();if(pr&&pr.catch)pr.catch(function(){synth(k)});return}}catch(e){}synth(k)}
function synth(k){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();var t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.connect(g);g.connect(ac.destination);
 var p={tick:[900,.04,.05,'square'],stamp:[90,.22,.3,'sine'],ok:[660,.3,.12,'triangle'],bad:[140,.25,.12,'sawtooth']}[k];
 o.type=p[3];o.frequency.setValueAtTime(p[0],t);if(k==='stamp')o.frequency.exponentialRampToValueAtTime(40,t+.2);if(k==='ok')o.frequency.setValueAtTime(990,t+.12);
 g.gain.setValueAtTime(p[2],t);g.gain.exponentialRampToValueAtTime(.001,t+p[1]);o.start(t);o.stop(t+p[1]+.02)}catch(e){}}
function ease(){return 'power3.out'}
function toast(m){var e=document.createElement('div');e.className='toast';e.textContent=m;document.body.appendChild(e);
 if(window.gsap&&!calm)gsap.from(e,{y:14,opacity:0,duration:.3,ease:ease()});setTimeout(function(){e.remove()},1800)}
function stars(n){var h='<div class="stars" aria-label="'+n+' of 3 stars">';for(var i=0;i<3;i++)h+=ic('star',i<n?'on':'');return h+'</div>'}
function caseById(id){return CASES.filter(function(c){return c.id===id})[0]}

/* ---------- home ---------- */
function home(){
 var h='<header class="top"><h1>'+ic('light','lh')+'<span>Harbour Files<small>three cases, all made up</small></span></h1><button class="ib" id="snd" aria-label="Sound">'+ic(S.sound?'sound':'mute')+'</button></header>'+
 '<p class="hello">Read the file, check the records, pin what matters, then name who did it and how.</p><div class="cases">';
 CASES.forEach(function(c){h+='<button class="case folder'+(S.stars[c.id]?' done':'')+'" data-id="'+c.id+'"><h2>'+esc(c.title)+'</h2><div class="meta">'+esc(c.place)+'</div><p>'+esc(c.brief.split('. ')[0])+'.</p><div class="row"><span class="lvl">'+c.level+'</span>'+stars(S.stars[c.id]||0)+'</div></button>'});
 h+='</div><div class="foot"><button class="btn ghost" id="exp">'+ic('down')+'Save backup</button><button class="btn ghost" id="imp">'+ic('up')+'Load backup</button><input type="file" id="file" accept="application/json" hidden></div>';
 app.innerHTML=h;
 $$('.case').forEach(function(b){b.onclick=function(){snd('tick');open(b.dataset.id)}});
 $('#snd').onclick=function(){S.sound=!S.sound;save();rainSound();home()};
 $('#exp').onclick=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='harbour-files-backup.json';a.click()};
 $('#imp').onclick=function(){$('#file').click()};
 $('#file').onchange=function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var o=JSON.parse(r.result);if(!o.stars)throw 0;S=Object.assign({stars:{},pins:{},notes:{},sound:true},o);save();home();toast('Backup loaded')}catch(x){toast('That file is not a backup')}};r.readAsText(f)};
 if(window.gsap&&!calm)gsap.from('.case',{y:26,opacity:0,duration:.6,stagger:.07,ease:ease()});
}

/* ---------- case ---------- */
var cur,tab,tblId,q,who,hints,wrong;
function open(id){cur=caseById(id);tab='brief';tblId=cur.tables[0].id;q='';who='';hints=0;wrong=0;S.pins[id]=S.pins[id]||[];shell();
 if(window.gsap&&!calm)gsap.from('#view .folder',{rotationX:-40,transformOrigin:'50% 0',opacity:0,duration:.7,ease:ease()})}
function shell(){
 app.innerHTML='<header class="top"><button class="ib" id="back" aria-label="Back to cases">'+ic('back')+'</button><h1>'+esc(cur.title)+'<small>'+esc(cur.place)+' / '+esc(cur.when)+'</small></h1><button class="ib" id="snd" aria-label="Sound">'+ic(S.sound?'sound':'mute')+'</button></header><main id="view"></main>'+
 '<nav class="bar"><div>'+[['brief','Brief','brief'],['sus','Suspects','people'],['rec','Records','table'],['nb','Notebook','pin']].map(function(t){return '<button class="nav" data-t="'+t[0]+'">'+ic(t[2])+t[1]+'</button>'}).join('')+'<button class="nav acc" id="acc">'+ic('stamp')+'Accuse</button></div></nav>';
 $('#back').onclick=function(){home()};$('#snd').onclick=function(){S.sound=!S.sound;save();rainSound();$('#snd').innerHTML=ic(S.sound?'sound':'mute')};
 $$('.nav[data-t]').forEach(function(b){b.onclick=function(){snd('tick');tab=b.dataset.t;view()}});$('#acc').onclick=accuse;view()}
function view(){
 $$('.nav[data-t]').forEach(function(b){b.classList.toggle('on',b.dataset.t===tab)});
 var v=$('#view');({brief:vBrief,sus:vSus,rec:vRec,nb:vNb})[tab](v);scrollTo(0,0)}
function mug(i){var h=(i*67+200)%360,sk=['#e2b48f','#c98f66','#f0c9a4','#a9704a'][i%4],hr=['#2b1d17','#6b4a2a','#bfbfc4','#14110f'][(i*3+1)%4],n=i+1;
 return '<svg class="mug" viewBox="0 0 78 98" aria-hidden="true"><rect width="78" height="98" fill="hsl('+h+',18%,34%)"/><path d="M62 6v86M58 20h8M58 40h8M58 60h8M58 80h8" stroke="#fff6" stroke-width="1"/><path d="M6 98c2-20 14-28 31-28s29 8 31 28z" fill="hsl('+h+',30%,22%)"/><rect x="31" y="56" width="12" height="16" fill="'+sk+'"/><ellipse cx="37" cy="42" rx="15" ry="18" fill="'+sk+'"/><path d="M21 40c-2-16 9-24 17-24s18 6 16 24c-3-8-8-12-16-12s-13 4-17 12z" fill="'+hr+'"/><circle cx="31" cy="43" r="1.6" fill="#2a1a12"/><circle cx="43" cy="43" r="1.6" fill="#2a1a12"/><path d="M32 52q5 3 10 0" stroke="#6a3a2a" stroke-width="1.6" fill="none" stroke-linecap="round"/><rect x="14" y="80" width="46" height="13" fill="#f4ecd4"/><text x="37" y="90" text-anchor="middle" font-family="monospace" font-size="9" font-weight="700" fill="#3a2a20">No. 0'+n+'</text></svg>'}
function typ(e,delay){if(calm){return}var t=e.textContent,n=0;e.textContent='';e.classList.add('type');setTimeout(function(){var id=setInterval(function(){n+=2;e.textContent=t.slice(0,n);if(n>=t.length){clearInterval(id);e.classList.add('done')}},16);e.onclick=function(){clearInterval(id);e.textContent=t;e.classList.add('done')}},delay||0)}
function vBrief(v){
 v.innerHTML='<div class="folder"><h2>'+esc(cur.title)+'</h2><div class="meta">'+esc(cur.place)+' / '+esc(cur.when)+'</div><p>'+esc(cur.brief)+'</p></div>'+
 '<p class="hint" id="hints">'+(hints?'':'Stuck? The chief can give a nudge.')+'</p><button class="btn ghost" id="hint">'+ic('bulb')+'Ask the chief ('+hints+'/'+cur.hints.length+')</button>';
 var bp=$('.folder p',v);if(bp&&!bp.dataset.t){bp.dataset.t=1;typ(bp,250)}
 $('#hints').innerHTML=cur.hints.slice(0,hints).map(function(t,i){return (i+1)+'. '+esc(t)}).join('<br>')||'Stuck? The chief can give a nudge.';
 $('#hint').onclick=function(){if(hints<cur.hints.length){hints++;snd('tick');vBrief(v)}else toast('No more nudges')}}
function vSus(v){
 v.innerHTML='<div class="suspects">'+cur.suspects.map(function(s,i){return '<div class="sus" style="--r:'+((i%2?.5:-.5))+'deg">'+mug(i)+'<h3>'+esc(s.n)+'</h3><div class="role">'+esc(s.r)+'</div><q>'+esc(s.s)+'</q><button class="btn" data-n="'+esc(s.n)+'">'+ic('table')+'Check the records</button></div>'}).join('')+'</div>';
 $$('.sus .btn').forEach(function(b){b.onclick=function(){who=b.dataset.n;q='';tab='rec';view()}});
 if(window.gsap&&!calm)gsap.from('.sus',{y:22,opacity:0,duration:.5,stagger:.06,ease:ease()});$$('.sus q').forEach(function(e,i){typ(e,i*350)})}
function vRec(v){
 var t=cur.tables.filter(function(x){return x.id===tblId})[0];
 var h='<div class="tabs">'+cur.tables.map(function(x){return '<button class="pill'+(x.id===tblId?' on':'')+'" data-t="'+x.id+'">'+esc(x.t)+'</button>'}).join('')+'</div>'+
 '<div class="tools"><input class="search" id="q" placeholder="Search the records" value="'+esc(q)+'" aria-label="Search"></div>'+
 '<div class="tabs"><button class="pill'+(who?'':' on')+'" data-w="">Everyone</button>'+cur.suspects.map(function(s){return '<button class="pill'+(who===s.n?' on':'')+'" data-w="'+esc(s.n)+'">'+esc(s.n.split(' ')[0])+'</button>'}).join('')+'</div>'+
 '<div class="wrap"><table><thead><tr>'+t.c.map(function(c){return '<th>'+esc(c)+'</th>'}).join('')+'</tr></thead><tbody id="rows"></tbody></table></div><p class="hint">Tap a row to pin it to your notebook.</p>';
 v.innerHTML=h;rows(t);
 $$('[data-t]',v).forEach(function(b){b.onclick=function(){tblId=b.dataset.t;vRec(v)}});
 $$('[data-w]',v).forEach(function(b){b.onclick=function(){who=b.dataset.w;vRec(v)}});
 $('#q').oninput=function(e){q=e.target.value;rows(t)}}
function rows(t){
 var pins=S.pins[cur.id],body=$('#rows'),n=0;body.innerHTML='';
 t.r.forEach(function(r,i){var txt=r.join(' ').toLowerCase();
  if(q&&txt.indexOf(q.toLowerCase())<0)return;
  if(who&&txt.indexOf(who.toLowerCase())<0&&txt.indexOf(who.split(' ')[1].toLowerCase())<0)return;
  var id=t.id+'-'+i,tr=document.createElement('tr');tr.className=pins.indexOf(id)>=0?'pin':'';
  tr.innerHTML=r.map(function(c){return '<td>'+esc(c)+'</td>'}).join('');
  tr.onclick=function(){var k=pins.indexOf(id);if(k>=0){pins.splice(k,1);tr.classList.remove('pin');snd('tick')}else{pins.push(id);tr.classList.add('pin');snd('stamp');if(window.gsap&&!calm)gsap.fromTo(tr,{scale:1.04,backgroundColor:'#c9a24b'},{scale:1,backgroundColor:'#2b3a2a',duration:.5,ease:ease(),clearProps:'backgroundColor,scale'})}save()};
  body.appendChild(tr);n++});
 if(!n){body.innerHTML='<tr><td colspan="'+t.c.length+'">Nothing here for that search. Try another table or choose Everyone.</td></tr>'}}
function vNb(v){
 var pins=S.pins[cur.id],h='<div class="nb">';
 pins.forEach(function(id){var p=id.split('-'),t=cur.tables.filter(function(x){return x.id===p[0]})[0],r=t.r[+p[1]];
  h+='<div class="note"><div><b>'+esc(t.t)+'</b>'+esc(r.join(' / '))+'</div><button class="ib" data-u="'+id+'" aria-label="Unpin">'+ic('x')+'</button></div>'});
 if(!pins.length)h+='<p class="hint">Nothing pinned yet. Open Records and tap the rows that matter.</p>';
 h+='<textarea class="pad" id="pad" placeholder="Your own notes">'+esc(S.notes[cur.id]||'')+'</textarea></div>';
 v.innerHTML=h;$('#pad').oninput=function(e){S.notes[cur.id]=e.target.value;save()};
 $$('[data-u]',v).forEach(function(b){b.onclick=function(){pins.splice(pins.indexOf(b.dataset.u),1);save();vNb(v)}})}

/* ---------- accuse ---------- */
function accuse(){
 var pick={s:-1,m:-1},m=document.createElement('div');m.className='modal';
 function draw(){m.innerHTML='<div class="sheet" role="dialog" aria-label="Make your accusation"><h2>Make your accusation</h2><h4>Who did it?</h4>'+
  cur.suspects.map(function(s,i){return '<button class="opt'+(pick.s===i?' on':'')+'" data-s="'+i+'">'+esc(s.n)+', '+esc(s.r.toLowerCase())+'</button>'}).join('')+'<h4>How did they do it?</h4>'+
  cur.methods.map(function(t,i){return '<button class="opt'+(pick.m===i?' on':'')+'" data-m="'+i+'">'+esc(t)+'</button>'}).join('')+
  '<div class="msg" id="msg"></div><div class="row"><button class="btn ghost" id="no">Keep looking</button><button class="btn red" id="go">'+ic('stamp')+'Stamp the file</button></div></div>';
  $$('[data-s]',m).forEach(function(b){b.onclick=function(){pick.s=+b.dataset.s;draw()}});$$('[data-m]',m).forEach(function(b){b.onclick=function(){pick.m=+b.dataset.m;draw()}});
  $('#no',m).onclick=function(){m.remove()};$('#go',m).onclick=function(){
   if(pick.s<0||pick.m<0){$('#msg',m).textContent='Choose a suspect and a method first.';return}
   if(cur.suspects[pick.s].n===cur.culprit&&pick.m===cur.correct){m.remove();win()}
   else{wrong++;snd('bad');$('#msg',m).textContent=cur.suspects[pick.s].n===cur.culprit?'Right person, but that is not how it happened.':'The file will not hold. Check the records again.';
    if(window.gsap&&!calm)gsap.fromTo($('.sheet',m),{x:-10},{x:0,duration:.5,ease:'elastic.out(1,.3)'})}}}
 draw();document.body.appendChild(m);}
function win(){
 var n=(wrong===0&&hints<=1)?3:(wrong<=1&&hints<=2)?2:1;S.stars[cur.id]=Math.max(S.stars[cur.id]||0,n);save();snd('ok');
 var m=document.createElement('div');m.className='modal';
 m.innerHTML='<div class="sheet res"><div class="stamp" id="st">CASE CLOSED</div>'+stars(n)+'<h2>'+esc(cur.culprit)+' did it</h2><p>'+esc(cur.solve)+'</p><div class="row"><button class="btn" id="ok">Back to the cases</button></div></div>';
 document.body.appendChild(m);$('#ok',m).onclick=function(){m.remove();home()};
 if(window.gsap&&!calm){gsap.from('#st',{scale:2.6,opacity:0,rotation:-30,duration:.45,ease:'power4.in',onComplete:function(){snd('stamp')}});gsap.from('.res .ico',{scale:0,opacity:0,duration:.4,stagger:.12,delay:.5,ease:'back.out(2)'})}}

/* ---------- harbour night: rain, fog, lighthouse beam, far lights, lightning ---------- */
var fx=$('#fx'),g=fx.getContext('2d'),FW,FH,rain=[],lights=[],flash=0,nextL=9,TT=0;
function fit(){var d=Math.min(2,devicePixelRatio||1);FW=innerWidth;FH=innerHeight;fx.width=FW*d;fx.height=FH*d;g.setTransform(d,0,0,d,0,0);rain=[];for(var i=0;i<130;i++)rain.push({x:Math.random()*FW,y:Math.random()*FH,v:620+Math.random()*420,l:9+Math.random()*14});lights=[];for(var j=0;j<9;j++)lights.push({x:Math.random()*FW,y:FH*(.05+Math.random()*.12),r:3+Math.random()*5,p:Math.random()*6,h:Math.random()<.7?42:12})}
addEventListener('resize',fit);fit();
var rn=null;
function rainSound(){if(!S.sound){if(rn)rn.g.gain.value=0;return}try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();if(!rn){var b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;var s=ac.createBufferSource();s.buffer=b;s.loop=true;var f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=3200;f.Q.value=.35;var gn=ac.createGain();gn.gain.value=0;s.connect(f);f.connect(gn);gn.connect(ac.destination);s.start();rn={g:gn}}rn.g.gain.value=.03}catch(e){}}
function thunder(){if(!S.sound||!ac)return;try{var b=ac.createBuffer(1,ac.sampleRate*2.5,ac.sampleRate),d=b.getChannelData(0),l=0;for(var i=0;i<d.length;i++){l=l*.97+(Math.random()*2-1)*.03;d[i]=l*Math.exp(-i/ac.sampleRate*1.6)*9}var s=ac.createBufferSource();s.buffer=b;var gn=ac.createGain();gn.gain.value=.5;s.connect(gn);gn.connect(ac.destination);s.start(ac.currentTime+.5)}catch(e){}}
addEventListener('pointerdown',function(){rainSound()},{once:true});
function night(now){var dt=.016;TT=now/1000;g.clearRect(0,0,FW,FH);
 var bx=FW*.86,by=FH*.1,ang=Math.sin(TT*.35)*.9+2.35,len=Math.max(FW,FH)*1.3;
 g.save();g.translate(bx,by);g.rotate(ang);var gr=g.createLinearGradient(0,0,len,0);gr.addColorStop(0,'rgba(255,230,160,.22)');gr.addColorStop(1,'rgba(255,230,160,0)');g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.lineTo(len,-len*.12);g.lineTo(len,len*.12);g.fill();g.restore();
 g.fillStyle='rgba(255,232,170,.9)';g.beginPath();g.arc(bx,by,3,0,7);g.fill();
 lights.forEach(function(l){var a=.35+.3*Math.sin(TT*1.4+l.p),gg=g.createRadialGradient(l.x,l.y,0,l.x,l.y,l.r*5);gg.addColorStop(0,'hsla('+l.h+',100%,70%,'+a+')');gg.addColorStop(1,'hsla('+l.h+',100%,60%,0)');g.fillStyle=gg;g.fillRect(l.x-l.r*5,l.y-l.r*5,l.r*10,l.r*10)});
 for(var k=0;k<3;k++){var fxp=((TT*(8+k*5)+k*300)%(FW+600))-300,fg=g.createRadialGradient(fxp,FH*(.25+k*.3),0,fxp,FH*(.25+k*.3),420);fg.addColorStop(0,'rgba(120,175,185,.09)');fg.addColorStop(1,'rgba(120,175,185,0)');g.fillStyle=fg;g.fillRect(fxp-420,FH*(.25+k*.3)-420,840,840)}
 g.strokeStyle='rgba(190,225,230,.26)';g.lineWidth=1.1;g.beginPath();rain.forEach(function(r){r.y+=r.v*dt;r.x-=r.v*dt*.16;if(r.y>FH){r.y=-20;r.x=Math.random()*FW+80}g.moveTo(r.x,r.y);g.lineTo(r.x+r.l*.16,r.y-r.l)});g.stroke();
 nextL-=dt;if(nextL<0){flash=1;nextL=14+Math.random()*20;setTimeout(thunder,60)}
 if(flash>0){g.fillStyle='rgba(210,235,255,'+(flash*flash*.22)+')';g.fillRect(0,0,FW,FH);flash-=dt*2.4}
 if(!calm)requestAnimationFrame(night)}
if(calm){night(0)}else requestAnimationFrame(night);
home();
})();
