(function(){var els=document.querySelectorAll('main section>*:not(.hero-in),.row,.contact-block>*,footer');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vin');io.unobserve(e.target)}})},{threshold:.12});
var counters=new Map();
els.forEach(function(el,i){if(el.classList.contains('reveal'))return;el.classList.add('vr');var p=el.parentElement,n=counters.get(p)||0;counters.set(p,n+1);el.style.setProperty('--vd',Math.min(n,6)*.08+'s');io.observe(el)})})();

/* back to top pill */
(function(){
var b=document.createElement('button');
b.className='to-top';b.type='button';b.textContent='↑ Top';b.setAttribute('aria-label','Back to top');
document.body.appendChild(b);
function chk(){b.classList.toggle('show',scrollY>600)}
addEventListener('scroll',chk,{passive:true});chk();
b.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})})
})();

/* Connect popover: close on outside tap / Esc; copy-email feedback */
(function(){
document.querySelectorAll('details.connect').forEach(function(d){
document.addEventListener('click',function(e){if(d.open&&!d.contains(e.target))d.open=false});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){d.open=false;var s=d.querySelector('summary');if(s)s.focus()}})
});
document.querySelectorAll('[data-copy]').forEach(function(b){
b.addEventListener('click',function(){
var t=b.getAttribute('data-copy')||'';
function ok(){b.classList.add('copied');setTimeout(function(){b.classList.remove('copied')},1400)}
try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,ok)}else{var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();ok()}}catch(err){ok()}
})
})
})();

/* ===== interaction batch: items 2,5,11,12,13,14,15 ===== */

/* 5. card-contained hover glow */
(function(){if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
document.querySelectorAll('.card,.featured').forEach(function(c){
c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})})})();

/* 11. command palette */
(function(){
var items=[
{t:'About',k:'page',u:'index.html',w:'home sheldon menezes about mumbai student'},
{t:'Projects',k:'page',u:'projects.html',w:'work things i build external personal'},
{t:'LifeFlow',k:'project',u:'lifeflow.html',w:'tasks notes planner calendar workspace productivity'},
{t:'WINDLAB',k:'project',u:'windlab.html',w:'turbine wind 3d three.js biology noise physics'},
{t:'Specter Engine',k:'project',u:'specter-engine.html',w:'kiroween game escape room puzzle detective temple'},
{t:'AI playground',k:'project',u:'ai-playground.html',w:'prompt injection llm security defences'},
{t:'Injection CTF',k:'project',u:'injection-ctf.html',w:'gemini jailbreak game levels achievements'},
{t:'Research',k:'page',u:'research.html',w:'papers icdec'},
{t:'Locating the Break',k:'research',u:'icdec-2026.html',w:'icdec 2026 paper pdf multi-agent attribution hosa'},
{t:'Reviews',k:'page',u:'reviews.html',w:'advisory work website suggestions'},
{t:'GODSTOCKSS review',k:'review',u:'godstockss-review.html',w:'website review 14 suggestions design usability'},
{t:'Education',k:'page',u:'education.html',w:'nmims mpstme acm csi coursework college'},
{t:'Course projects',k:'page',u:'course-projects.html',w:'coursework physics biology electronics engineering'},
{t:'Terminal mode',k:'page',u:'terminal.html',w:'command line shell'},
{t:'Copy email',k:'action',w:'contact mail address clipboard'},
{t:'LinkedIn',k:'link',u:'https://www.linkedin.com/in/sheldon-menezes/',w:'contact social profile'},
{t:'GitHub',k:'link',u:'https://github.com/BrightShadow0',w:'contact code repositories profile'}];
var wrap=document.createElement('div');wrap.className='pk-wrap';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-label','Command palette');wrap.hidden=true;
var panel=document.createElement('div');panel.className='pk';
var inp=document.createElement('input');inp.className='pk-in';inp.placeholder='Search pages and projects…';inp.setAttribute('aria-label','Filter commands');
var list=document.createElement('ul');list.className='pk-list';
panel.appendChild(inp);panel.appendChild(list);wrap.appendChild(panel);document.body.appendChild(wrap);
var sel=0,vis=[];
function copyMail(li){function done(){if(li){var t=li.firstChild;t.textContent='Copied!';setTimeout(function(){t.textContent='Copy email'},1200)}}
try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText('turingtestdummy1@gmail.com').then(done,done)}else{done()}}catch(e){done()}}
function render(){var q=inp.value.trim().toLowerCase();vis=items.filter(function(i){return !q||(i.t+' '+(i.w||'')).toLowerCase().indexOf(q)>-1});
list.innerHTML='';if(sel>=vis.length)sel=Math.max(0,vis.length-1);
if(!vis.length){var n=document.createElement('li');n.className='pk-none';n.textContent='No matches';list.appendChild(n);return}
vis.forEach(function(it,idx){var li=document.createElement('li');var name=document.createElement('span');name.textContent=it.t;var kind=document.createElement('span');kind.className='pk-kind';kind.textContent=it.k;
li.appendChild(name);li.appendChild(kind);if(idx===sel)li.classList.add('sel');
li.addEventListener('click',function(){activate(it,li)});li.addEventListener('pointermove',function(){if(sel!==idx){sel=idx;paint()}});
list.appendChild(li)})}
function paint(){Array.prototype.forEach.call(list.children,function(li,idx){li.classList.toggle('sel',idx===sel)})}
function activate(it,li){if(it.u){if(it.k==='link')window.open(it.u,'_blank','noopener');else location.href=it.u;return}copyMail(li)}
function open(){wrap.hidden=false;requestAnimationFrame(function(){wrap.classList.add('open')});inp.value='';sel=0;render();inp.focus()}
function close(){wrap.classList.remove('open');setTimeout(function(){wrap.hidden=true},180)}
addEventListener('keydown',function(e){
if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();wrap.hidden?open():close();return}
if(wrap.hidden)return;
if(e.key==='Escape'){close()}
else if(e.key==='ArrowDown'){e.preventDefault();sel=Math.min(sel+1,vis.length-1);paint()}
else if(e.key==='ArrowUp'){e.preventDefault();sel=Math.max(sel-1,0);paint()}
else if(e.key==='Enter'&&vis[sel]){activate(vis[sel],list.children[sel])}});
inp.addEventListener('input',function(){sel=0;render()});
wrap.addEventListener('click',function(e){if(e.target===wrap)close()});
document.querySelectorAll('.pk-hint').forEach(function(b){b.addEventListener('click',open)})})();

/* 14. github activity (public API, hourly cache, silent on failure) */
(function(){var box=document.getElementById('gh-list');if(!box)return;var sec=document.getElementById('gh');
function rel(iso){var d=(Date.now()-new Date(iso).getTime())/864e5;return d<1?'today':d<2?'1d ago':d<31?Math.floor(d)+'d ago':Math.floor(d/30)+'mo ago'}
function eligible(repos){return repos.filter(function(r){var n=(r.name||'').toLowerCase();return n!=='brightshadow0'&&n!=='portfolio'&&n!=='orthocad'})}
function render(repos){box.innerHTML='';box.removeAttribute('aria-busy');eligible(repos).forEach(function(r){
var a=document.createElement('a');a.className='gh-item';a.href=r.html_url;a.target='_blank';a.rel='noopener noreferrer';
var left=document.createElement('span');var nm=document.createElement('span');nm.className='gh-name';nm.textContent=r.name;
var ds=document.createElement('span');ds.className='gh-desc';ds.textContent=r.description||'';
var meta=document.createElement('span');meta.className='gh-meta';meta.textContent=(r.language?r.language+' · ':'')+rel(r.pushed_at);
left.appendChild(nm);left.appendChild(ds);a.appendChild(left);a.appendChild(meta);box.appendChild(a)})}
var KEY='gh-repos-v5';
try{var c=JSON.parse(localStorage.getItem(KEY)||'null');if(c&&Date.now()-c.t<36e5){render(c.d);return}}catch(e){}
function j(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json()})}
Promise.all([j('https://api.github.com/users/BrightShadow0/repos?sort=pushed&per_page=6'),j('https://api.github.com/repos/BrightShadow0/WINDLAB').catch(function(){return null})]).then(function(a){var top=eligible(a[0]).slice(0,2),w=a[1];
if(w&&!top.some(function(r){return r.name===w.name})){w.description='Interactive 3D wind-turbine simulator';top.push(w)}
render(top);try{localStorage.setItem(KEY,JSON.stringify({t:Date.now(),d:top}))}catch(e){}}).catch(function(){if(sec)sec.style.display='none'})})();

/* 15. research pipeline diagram: start on scroll into view */
(function(){var f=document.querySelector('.pipe-c');if(!f)return;
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)f.classList.add('play')})},{threshold:.3}).observe(f)})();
/* platform-aware palette hint: ⌘K on Apple, Ctrl K elsewhere */
(function(){var apple=/Mac|iPhone|iPad|iPod/i.test((navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||navigator.userAgent);document.querySelectorAll('.pk-hint').forEach(function(b){b.textContent=apple?'\u2318K':'Ctrl K';b.setAttribute('aria-label','Open command palette ('+(apple?'Command':'Control')+' K)')})})();


/* mobile nav: hamburger on the left opens an overlapping drawer */
(function(){
var nav=document.querySelector('body>nav .nav-links'),inner=document.querySelector('body>nav .nav-inner');
if(!nav||!inner)return;
var mq=window.matchMedia('(max-width:700px)');
var btn=document.createElement('button');btn.type='button';btn.className='mnav-btn';
btn.setAttribute('aria-label','Open menu');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','mnav');
btn.innerHTML='<span></span><span></span><span></span>';
inner.insertBefore(btn,inner.firstChild);
var scrim=document.createElement('div');scrim.className='mnav-scrim';
var dr=document.createElement('aside');dr.id='mnav';dr.className='mnav';dr.setAttribute('aria-label','Menu');dr.setAttribute('aria-hidden','true');
var h='<div class="mnav-head"><span>Menu</span><button type="button" class="mnav-x" aria-label="Close menu">&times;</button></div><div class="mnav-list">';
nav.querySelectorAll(':scope>a:not(.gh-ico)').forEach(function(a){
h+='<a href="'+a.getAttribute('href')+'"'+(a.hasAttribute('aria-current')?' aria-current="page"':'')+'>'+a.textContent+'</a>';});
h+='</div><div class="mnav-sep"></div><div class="mnav-list mnav-ext">';
var li=nav.querySelector('.connect-pop a[href*="linkedin"]'),gh=nav.querySelector('a.gh-ico'),mail=nav.querySelector('[data-copy]');
if(li)h+='<a href="'+li.href+'" target="_blank" rel="noopener noreferrer">LinkedIn</a>';
if(mail)h+='<button type="button" class="mnav-mail" data-mail="'+mail.getAttribute('data-copy')+'">Email<span>'+mail.getAttribute('data-copy')+'</span></button>';
if(gh)h+='<a href="'+gh.href+'" target="_blank" rel="noopener noreferrer">GitHub</a>';
h+='</div>';
dr.innerHTML=h;document.body.appendChild(scrim);document.body.appendChild(dr);
function set(o){document.documentElement.classList.toggle('mnav-open',o);btn.setAttribute('aria-expanded',o?'true':'false');dr.setAttribute('aria-hidden',o?'false':'true');
if(o){dr.querySelector('.mnav-x').focus()}else{btn.focus({preventScroll:true})}}
function isOpen(){return document.documentElement.classList.contains('mnav-open')}
btn.addEventListener('click',function(){set(!isOpen())});
scrim.addEventListener('click',function(){set(false)});
dr.querySelector('.mnav-x').addEventListener('click',function(){set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&isOpen())set(false)});
(mq.addEventListener?mq.addEventListener.bind(mq,'change'):mq.addListener.bind(mq))(function(){if(!mq.matches&&isOpen())set(false)});
var m=dr.querySelector('.mnav-mail');
if(m)m.addEventListener('click',function(){var t=m.getAttribute('data-mail');try{navigator.clipboard.writeText(t)}catch(e){}
m.classList.add('copied');setTimeout(function(){m.classList.remove('copied')},1400)});
})();

