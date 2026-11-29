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
/* 2. progress hairline */
(function(){var bar=document.createElement('div');bar.className='ph-line';bar.setAttribute('aria-hidden','true');var fill=document.createElement('i');bar.appendChild(fill);document.body.appendChild(bar);
function up(){var max=document.documentElement.scrollHeight-innerHeight;fill.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0)+')'}
addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up()})();

/* 5. card-contained hover glow */
(function(){if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
document.querySelectorAll('.card,.featured').forEach(function(c){
c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})})})();

/* 11. command palette */
(function(){
var items=[
{t:'About',k:'page',u:'index.html'},
{t:'Projects',k:'page',u:'projects.html'},
{t:'Research',k:'page',u:'research.html'},
{t:'Education',k:'page',u:'education.html'},
{t:'Coursework',k:'page',u:'course-projects.html'},
{t:'Story mode',k:'page',u:'story.html'},
{t:'Copy email',k:'action'},
{t:'LinkedIn',k:'link',u:'https://www.linkedin.com/in/sheldon-menezes/'},
{t:'GitHub',k:'link',u:'https://github.com/BrightShadow0'}];
var wrap=document.createElement('div');wrap.className='pk-wrap';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-label','Command palette');wrap.hidden=true;
var panel=document.createElement('div');panel.className='pk';
var inp=document.createElement('input');inp.className='pk-in';inp.placeholder='Jump to...';inp.setAttribute('aria-label','Filter commands');
var list=document.createElement('ul');list.className='pk-list';
panel.appendChild(inp);panel.appendChild(list);wrap.appendChild(panel);document.body.appendChild(wrap);
var sel=0,vis=[];
function copyMail(li){function done(){if(li){var t=li.firstChild;t.textContent='Copied!';setTimeout(function(){t.textContent='Copy email'},1200)}}
try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText('turingtestdummy1@gmail.com').then(done,done)}else{done()}}catch(e){done()}}
function render(){var q=inp.value.trim().toLowerCase();vis=items.filter(function(i){return !q||i.t.toLowerCase().indexOf(q)>-1});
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

/* 12. terminal */
(function(){var term=document.getElementById('term');if(!term)return;
var body=term.querySelector('.term-body'),inp=term.querySelector('.term-in');
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function scrollEnd(){body.scrollTop=body.scrollHeight}
function line(txt){var d=document.createElement('div');d.className='t-out';body.appendChild(d);
if(reduce){d.textContent=txt;scrollEnd();return}
var i=0;(function tick(){d.textContent=txt.slice(0,++i);scrollEnd();if(i<txt.length)setTimeout(tick,10)})()}
function echo(cmd){var d=document.createElement('div');d.className='t-cmd';d.textContent='$ '+cmd;body.appendChild(d);scrollEnd()}
function go(u){setTimeout(function(){location.href=u},900)}
var CMDS={
help:function(){line('whoami  projects  research  education  contact  story  clear')},
whoami:function(){line('Sheldon Menezes - computer engineering student in Mumbai. Builds web apps; researches how security failures travel through multi-agent LLM pipelines.')},
projects:function(){line('LifeFlow, WINDLAB, Prompt Injection Playground and more. Opening projects...');go('projects.html')},
research:function(){line('Locating the Break (ICDEC 2026): failure attribution in multi-agent LLM pipelines. Opening research...');go('research.html')},
education:function(){line('MBA Tech Computer Engineering, SVKM\'s NMIMS MPSTME. Opening education...');go('education.html')},
contact:function(){line('turingtestdummy1@gmail.com - copied to clipboard.');try{if(navigator.clipboard)navigator.clipboard.writeText('turingtestdummy1@gmail.com')}catch(e){}},
story:function(){line('Opening story mode...');go('story.html')}};
function run(raw){var c=raw.trim().toLowerCase();if(!c)return;echo(raw);
if(c==='clear'){body.innerHTML='';return}
if(CMDS[c])CMDS[c]();else line('command not found: '+c+' - try "help"')}
inp.addEventListener('keydown',function(e){if(e.key==='Enter'){run(inp.value);inp.value=''}e.stopPropagation()});
term.addEventListener('click',function(){inp.focus()})})();

/* 13. now strip clock */
(function(){var el=document.getElementById('now-time');if(!el)return;
function t(){el.textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Kolkata'}).format(new Date())+' IST'}
t();setInterval(t,30000)})();

/* 14. github activity (public API, hourly cache, silent on failure) */
(function(){var box=document.getElementById('gh-list');if(!box)return;var sec=document.getElementById('gh');
function rel(iso){var d=(Date.now()-new Date(iso).getTime())/864e5;return d<1?'today':d<2?'1d ago':d<31?Math.floor(d)+'d ago':Math.floor(d/30)+'mo ago'}
function render(repos){box.innerHTML='';repos.forEach(function(r){
var a=document.createElement('a');a.className='gh-item';a.href=r.html_url;a.target='_blank';a.rel='noopener noreferrer';
var left=document.createElement('span');var nm=document.createElement('span');nm.className='gh-name';nm.textContent=r.name;
var ds=document.createElement('span');ds.className='gh-desc';ds.textContent=r.description||'';
var meta=document.createElement('span');meta.className='gh-meta';meta.textContent=(r.language?r.language+' · ':'')+rel(r.pushed_at);
left.appendChild(nm);left.appendChild(ds);a.appendChild(left);a.appendChild(meta);box.appendChild(a)})}
var KEY='gh-repos-v1';
try{var c=JSON.parse(localStorage.getItem(KEY)||'null');if(c&&Date.now()-c.t<36e5){render(c.d);return}}catch(e){}
fetch('https://api.github.com/users/BrightShadow0/repos?sort=pushed&per_page=3').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){var top=d.slice(0,3);render(top);try{localStorage.setItem(KEY,JSON.stringify({t:Date.now(),d:top}))}catch(e){}}).catch(function(){if(sec)sec.style.display='none'})})();

/* 15. research pipeline diagram: start on scroll into view */
(function(){var f=document.querySelector('.pipe-c');if(!f)return;
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)f.classList.add('play')})},{threshold:.3}).observe(f)})();
