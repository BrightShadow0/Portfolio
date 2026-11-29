(function(){var els=document.querySelectorAll('main section>*:not(.hero-in),.row,.contact-block>*,footer');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vin');io.unobserve(e.target)}})},{threshold:.12});
els.forEach(function(el,i){if(el.classList.contains('reveal'))return;el.classList.add('vr');el.style.setProperty('--vd',(i%4)*.06+'s');io.observe(el)})})();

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
document.querySelectorAll('.cp-copy').forEach(function(b){
b.addEventListener('click',function(){
var t=b.getAttribute('data-copy')||'';
function ok(){b.textContent='copied';b.classList.add('ok');setTimeout(function(){b.textContent='copy';b.classList.remove('ok')},1400)}
try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,ok)}else{var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();ok()}}catch(err){ok()}
})
})
})();
