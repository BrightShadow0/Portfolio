/* v30+: inlined engine - pointer light, v33 story-animation pass, scroll-restore, melt.
   Pointer light: range 260px, steep response, no tracking lag, snap to cursor tip.
   v33: story-animation pass - entry nav swap, staggered name beat, spade flies home,
   pipeline nodes wake, timeline dots ignite, two-stage chapter titles, progress hairline,
   leftover cursor-spot code removed. */
/* ===== Scrollytelling engine — story.js ===== */
(function(){
"use strict";
var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var coarse = window.matchMedia('(pointer: coarse)').matches;
var body = document.body;

/* keep the reader's place across refreshes: save on leave, restore on entry */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
try {
  var savedY = parseInt(sessionStorage.getItem('storyY') || '0', 10);
  var saveY = function(){ sessionStorage.setItem('storyY', String(window.scrollY || window.pageYOffset || 0)); };
  addEventListener('beforeunload', saveY);
  addEventListener('pagehide', saveY);
  var lastSave = 0;
  addEventListener('scroll', function(){ var n = Date.now(); if (n - lastSave > 400) { lastSave = n; saveY(); } }, {passive:true});
  if (savedY > 0 && !location.hash) {
    var restoreY = function(){ document.documentElement.style.scrollBehavior = 'auto'; window.scrollTo(0, savedY); };
    restoreY(); setTimeout(restoreY, 100); setTimeout(restoreY, 600); setTimeout(restoreY, 1500);
  }
} catch (e) {}

/* debug/screenshot hooks: #p=0.42 forces pin progress; #all=1 reveals everything */
var forceP = null, pm = /[#&]p=([\d.]+)/.exec(location.hash || '');
if (pm) forceP = Math.min(1, Math.max(0, parseFloat(pm[1])));
var flatMode = /[#&]flat=1/.test(location.hash || '');

/* ---- nav swap: on story entry the classic bar hands over to the dock, once ---- */
var navAway = false;
function navSwap(){
  if (navAway) return;
  navAway = true;
  body.classList.add('nav-away');
}

/* ---- intro pin ---- */
var pin = document.querySelector('.pin');
var markOrbit = document.querySelector('.mark-orbit');
var beats = Array.prototype.slice.call(document.querySelectorAll('.beat'));
var hint = document.querySelector('.scroll-hint');

/* split the name beat into words for the staggered entrance */
var nameWords = [];
(function(){
  var h = document.querySelector('.beat h1');
  if (!h) return;
  var parts = h.textContent.trim().split(/\s+/);
  h.textContent = '';
  parts.forEach(function(word, i){
    var ws = document.createElement('span');
    ws.className = 'wd';
    ws.textContent = word;
    h.appendChild(ws);
    if (i < parts.length - 1) h.appendChild(document.createTextNode(' '));
    nameWords.push(ws);
  });
})();
var beatLanded = [false, false, false, false];

/* ---- orb light: travels the rim on its own; follows the pointer when it is in range, brighter when closer; white once clicked ---- */
var markEl = document.querySelector('.mark');
var markPath = markEl ? markEl.querySelector('path') : null;
var ptr = null, angC = 0, lvlC = 0.34, lastT = 0, pulseT = 0;
function pointerInfo(){
 var r = markEl.getBoundingClientRect(), dx = ptr.x - (r.left + r.width/2), dy = ptr.y - (r.top + r.height/2);
 var inside = false;
 try {
 var ctm = markPath.getScreenCTM(), svg = markPath.ownerSVGElement, pt = svg.createSVGPoint();
 pt.x = ptr.x; pt.y = ptr.y;
 inside = markPath.isPointInFill(pt.matrixTransform(ctm.inverse()));
 } catch (err) {}
 return { d: Math.hypot(dx, dy), r: r.width/2, ang: Math.atan2(dx, -dy) * 180 / Math.PI, inside: inside };
}
/* glow layers: blur lives on a parent so the spill is not clipped by the spade-shaped mask */
if (markEl && !markOrbit.querySelector('.glow')) {
 ['g3','g2','g1'].forEach(function(c){
 var g = document.createElement('div'); g.className = 'glow ' + c; g.setAttribute('aria-hidden','true');
 g.appendChild(document.createElement('i')); markOrbit.insertBefore(g, markEl);
 });
}
if (markEl && !markOrbit.querySelector('.gr')) {
 ['gr0','gr1'].forEach(function(c){
 var g = document.createElement('div'); g.className = 'glow gr ' + c; g.setAttribute('aria-hidden','true');
 g.appendChild(document.createElement('i')); markOrbit.insertBefore(g, markEl.nextSibling);
 });
}
function lightTick(t){
 requestAnimationFrame(lightTick);
 if (!markEl || !pin) return;
 var dt = Math.min(0.05, (t - lastT) / 1000 || 0.016); lastT = t;
 var follow = false, n = 0;
 if (ptr && !coarse && !flatMode) {
 var m = pointerInfo();
 var q = Math.max(0, Math.min(1, 1 - (m.d - m.r) / 120)); n = q * q * (3 - 2 * q);
 follow = n > 0 && !m.inside;
 if (follow) { var da = ((((m.ang - angC + 180) % 360) + 360) % 360) - 180; var stp = da * (1 - Math.exp(-dt * 13)); var mx = 540 * dt; angC += Math.max(-mx, Math.min(mx, stp)); }
 }
 if (!follow && !reduce) angC += 30 * dt;
 angC = ((angC % 360) + 360) % 360;
 var AMB = 0.16; var target = AMB; if (ptr && !coarse && !flatMode) { target = (m.inside) ? 1 : (follow ? AMB + (1 - AMB) * Math.pow(n, 2.2) : AMB); }
 lvlC += (target - lvlC) * (1 - Math.exp(-dt * 14));
 pulseT *= Math.exp(-dt * 2.6);
 markOrbit.style.setProperty('--ang', angC.toFixed(1));
 markOrbit.style.setProperty('--lvl', (lvlC + pulseT * 0.5).toFixed(3));
}
if (markEl) {
 requestAnimationFrame(lightTick);
 addEventListener('pointermove', function(e){ ptr = { x: e.clientX, y: e.clientY }; }, {passive:true});
 addEventListener('click', function(e){
 var r = markEl.getBoundingClientRect(), d = Math.hypot(e.clientX - (r.left + r.width/2), e.clientY - (r.top + r.height/2));
 if (r.width > 0 && d <= r.width/2 * 1.1) body.classList.toggle('mark-white');
 });
}


function ease(t){ return t<0?0:t>1?1:t*t*(3-2*t); }

function pinUpdate(){
  if (!pin || flatMode) return;
  if (reduce){ document.querySelectorAll('.beat').forEach(function(b){ b.style.opacity = '1'; b.style.visibility = 'visible'; }); return; }
  var r = pin.getBoundingClientRect();
  var total = pin.offsetHeight - innerHeight;
  var p = forceP !== null ? forceP : ease(Math.min(1, Math.max(0, -r.top / total)));

  /* mark: drifts + breathes during the pin, then melts away into the
     background as the intro ends - no travel, no dock */
  var drift = Math.sin(p * Math.PI) * -26;             /* slight rise mid-sequence */
  var melt = ease((p - 0.78) / 0.22);                  /* dissolve over the last stretch */
  var mScale = 1 + melt * 0.5;
  markOrbit.style.transform = 'translate(0px,' + (drift - melt * 40).toFixed(1) + 'px) scale(' + mScale.toFixed(4) + ')';
  markOrbit.style.opacity = (1 - melt).toFixed(3);
  markOrbit.style.filter = melt > 0.001 ? 'blur(' + (melt * 14).toFixed(1) + 'px)' : '';

  /* beats: four caption beats across the pin; beat 0 staggers its name words */
  var windows = [[0.04,0.22],[0.30,0.48],[0.56,0.74],[0.80,0.93]];
  for (var i=0;i<beats.length;i++){
    var w = windows[i], b = beats[i];
    var fadeIn = ease((p - w[0]) / 0.07);
    var fadeOut = 1 - ease((p - (w[1]-0.06)) / 0.07);
    var o = Math.min(fadeIn, fadeOut);
    b.style.opacity = o.toFixed(3);
    b.style.filter = 'blur(' + ((1-o)*6).toFixed(2) + 'px)';
    b.style.visibility = o <= 0.001 ? 'hidden' : 'visible';
    if (i === 0 && nameWords.length){
      b.style.transform = 'translateX(-50%)';
      for (var k=0;k<nameWords.length;k++){
        var wIn = ease((p - w[0] - k*0.022) / 0.07);
        var wo = Math.min(wIn, fadeOut);
        nameWords[k].style.opacity = wo.toFixed(3);
        nameWords[k].style.transform = 'translateY(' + ((1-wIn)*34 - (1-fadeOut)*18).toFixed(1) + 'px) scale(' + (0.95 + 0.05*wIn).toFixed(4) + ')';
        nameWords[k].style.filter = 'blur(' + ((1-wo)*8).toFixed(2) + 'px)';
      }
    } else {
      b.style.transform = 'translateX(-50%) translateY(' + ((1-fadeIn)*26 - (1-fadeOut)*18) + 'px)';
    }
    /* spade gives a small light pulse each time a beat lands */
    if (!beatLanded[i] && fadeIn >= 1 && o > 0.5){ beatLanded[i] = true; pulseT = 1; }
    if (o <= 0.02) beatLanded[i] = false;
  }
  if (hint) hint.style.opacity = String(Math.max(0, 1 - p * 6));
}

/* ---- chapter reveals ---- */
var io = new IntersectionObserver(function(es){
  es.forEach(function(e){
    if (e.isIntersecting){ e.target.classList.add('vin'); io.unobserve(e.target); }
  });
}, {threshold:.08, rootMargin:'0px 0px 6% 0px'});
document.querySelectorAll('.rv').forEach(function(el){ io.observe(el); });

/* chapter + finale titles: per-character cascade (replaces block reveal on those titles) */
if (!reduce) {
  document.querySelectorAll('.ch-body h2, .finale h2').forEach(function(h){
    h.setAttribute('aria-label', h.textContent);
    var idx = 0;
    (function split(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(n){
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split('').forEach(function(ch){
            var s = document.createElement('span');
            s.className = 'lc'; s.setAttribute('aria-hidden','true');
            s.style.setProperty('--ld', (idx++ * 0.022).toFixed(3) + 's');
            s.textContent = ch; frag.appendChild(s);
          });
          node.replaceChild(frag, n);
        } else split(n);
      });
    })(h);
    h.classList.add('rv','lc-split'); io.observe(h);
  });
}

/* stagger inside grids */
document.querySelectorAll('[data-stagger]').forEach(function(group){
  Array.prototype.forEach.call(group.children, function(kid, i){
    kid.style.setProperty('--d', (i*0.08).toFixed(2) + 's');
  });
});

/* ---- project cards: cursor glow + tilt ---- */
if (!reduce && !coarse){
  document.querySelectorAll('.card').forEach(function(card){
    card.addEventListener('pointermove', function(e){
      var r = card.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty('--mx', x+'px');
      card.style.setProperty('--my', y+'px');
      var rx = ((y / r.height) - .5) * -4, ry = ((x / r.width) - .5) * 5;
      card.style.transform = 'perspective(800px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
    });
    card.addEventListener('pointerleave', function(){ card.style.transform = ''; });
  });
}

/* ---- research pipeline: wires draw with scroll, then the break shows ---- */
var pipeWrap = document.querySelector('.pipe-wrap');
var wires = Array.prototype.slice.call(document.querySelectorAll('.pipe .wire'));
wires.forEach(function(w){
  var len = w.getTotalLength();
  w.style.strokeDasharray = len;
  w.style.strokeDashoffset = len;
});
var pipeSvg = document.querySelector('.pipe');
var pipeNodes = pipeSvg ? Array.prototype.slice.call(pipeSvg.querySelectorAll('g')) : [];
function pipeUpdate(){
  if (!pipeWrap || flatMode || !pipeSvg) return;
  var r = pipeWrap.getBoundingClientRect();
  var p = ease(Math.min(1, Math.max(0, (innerHeight*0.98 - r.top) / (innerHeight*0.5))));
  wires.forEach(function(w, i){
    var len = w.getTotalLength();
    var local = ease(Math.min(1, Math.max(0, (p - i*0.22) / 0.34)));
    w.style.strokeDashoffset = String(len * (1 - local));
    /* wake the node each wire points at as the wire completes */
    if (local >= 1 && pipeNodes[i+1]) pipeNodes[i+1].classList.add('node-wake');
  });
  /* the first node wakes as the drawing starts */
  if (p > 0.02 && pipeNodes[0]) pipeNodes[0].classList.add('node-wake');
  var shown = p > 0.82;
  pipeSvg.classList.toggle('break-shown', shown);
  if (shown) pipeSvg.classList.add('ripple-once');
}

/* ---- education timeline draw ---- */
var tline = document.querySelector('.tline');
var tlItems = tline ? Array.prototype.slice.call(tline.querySelectorAll('.tl-item')) : [];
function tlUpdate(){
  if (!tline || flatMode) return;
  var r = tline.getBoundingClientRect();
  var p = ease(Math.min(1, Math.max(0, (innerHeight*0.8 - r.top) / (r.height + innerHeight*0.25))));
  tline.style.setProperty('--tl', p.toFixed(3));
  /* each item's dot ignites as the drawn line passes it */
  for (var i=0;i<tlItems.length;i++){
    tlItems[i].classList.toggle('tl-lit', p >= (i + 0.6) / tlItems.length);
  }
}

/* ---- progress dots ---- */
var chapters = Array.prototype.slice.call(document.querySelectorAll('.chapter'));
var scrollbarFill = document.querySelector('.scrollbar i');
var dots = Array.prototype.slice.call(document.querySelectorAll('.dots a'));
var exitLink = document.querySelector('.dock a.exit');
var exitMap = {about:'index.html', projects:'projects.html', research:'research.html', education:'education.html', contact:'index.html'};
function dotsUpdate(){
  var mid = scrollY + innerHeight*0.4;
  var active = -1;
  chapters.forEach(function(ch, i){ if (ch.offsetTop <= mid) active = i; });
  dots.forEach(function(d, i){ d.classList.toggle('on', i === active); });
  /* Classic exit lands on the classic page matching the active chapter */
  if (exitLink && chapters[active]){
    var t = exitMap[chapters[active].id] || 'index.html';
    if (exitLink.getAttribute('href') !== t) exitLink.setAttribute('href', t);
  }
  /* scroll progress hairline under the top edge */
  if (scrollbarFill){
    var max = document.documentElement.scrollHeight - innerHeight;
    scrollbarFill.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0).toFixed(4) + ')';
  }
}

/* ---- master rAF loop ---- */
var sym = /[#&]sy=(\d+)/.exec(location.hash || '');
if (sym) { var syN = parseInt(sym[1], 10); var syGo = function(){ document.documentElement.style.scrollBehavior = 'auto'; window.scrollTo(0, syN); request(); body.setAttribute('data-sy', String(window.scrollY || window.pageYOffset)); }; setTimeout(syGo, 80); setTimeout(syGo, 600); setTimeout(syGo, 1500); }
if (forceP !== null) navSwap();
if (/[#&]all=1/.test(location.hash || '')) {
  document.querySelectorAll('.rv').forEach(function(el){ el.classList.add('vin'); });
  var pq = document.querySelector('.pipe'); if (pq) pq.classList.add('break-shown');
  var tq = document.querySelector('.tline'); if (tq) tq.style.setProperty('--tl', '1');
}
if (/[#&]flat=1/.test(location.hash || '')) {
  body.classList.add('flat', 'nav-away');
  document.querySelectorAll('.rv').forEach(function(el){ el.classList.add('vin'); });
  var pf = document.querySelector('.pipe'); if (pf) pf.classList.add('break-shown');
  wires.forEach(function(w){ w.style.strokeDashoffset = '0'; });
  var tf = document.querySelector('.tline'); if (tf) tf.style.setProperty('--tl', '1');
  document.querySelectorAll('.beat').forEach(function(b){ b.style.opacity = '1'; b.style.visibility = 'visible'; });
}
var ticking = false;
function frame(){
  ticking = false;
  pinUpdate(); pipeUpdate(); tlUpdate(); dotsUpdate();
}
function request(){ if (!ticking){ ticking = true; requestAnimationFrame(frame); } }
addEventListener('scroll', request, {passive:true});
addEventListener('resize', request);
request();
/* v33: swap the nav once on entry (classic bar out, dock in), not on first scroll */
if (!navAway) { if (reduce || flatMode) navSwap(); else setTimeout(navSwap, 550); }
/* no idle polling: frame() output depends only on scroll/viewport, and the
   spade light runs on its own rAF - the engine sleeps between scroll events */
})();
