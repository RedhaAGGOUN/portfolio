(function(){
  var root=document.documentElement, ok=['en','fr','ar'];
  function fromHash(){var m=/^#(en|fr|ar)(?:-|$)/.exec(location.hash||'');return m?m[1]:null}
  function saved(){try{return localStorage.getItem('rca-lang')}catch(e){return null}}
  function guess(){var n=(navigator.language||'en').slice(0,2).toLowerCase();return ok.indexOf(n)>-1?n:'en'}
  function set(l,keep){
    root.setAttribute('data-l',l);root.lang=l;
    try{localStorage.setItem('rca-lang',l)}catch(e){}
    var b=document.querySelectorAll('.sw button');
    for(var i=0;i<b.length;i++){b[i].setAttribute('aria-pressed',b[i].getAttribute('data-set')===l?'true':'false')}
  }
  set(fromHash()||saved()||guess());
  window.addEventListener('hashchange',function(){var l=fromHash();if(l){set(l)}});
  document.addEventListener('click',function(e){
    var t=e.target.closest?e.target.closest('.sw button'):null;if(!t)return;
    var l=t.getAttribute('data-set'),cur=/^#(?:en|fr|ar)-([a-z]+)$/.exec(location.hash||''),sec=cur?cur[1]:'top';
    set(l);
    var el=document.getElementById(l+'-'+sec);
    if(sec==='top'){try{history.replaceState(null,'','#'+l)}catch(x){location.hash=l}window.scrollTo(0,0)}
    else{location.hash=l+'-'+sec;if(el&&el.scrollIntoView)el.scrollIntoView()}
  });
})();
(function(){document.documentElement.classList.add('js');
var bar=document.createElement('div');bar.className='progress';document.body.prepend(bar);
function p(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;bar.style.transform='scaleX('+(m>0?Math.min(1,h.scrollTop/m):0)+')'}
addEventListener('scroll',p,{passive:true});p();
var sel='.door,.figs div,.sec-h,.sec .intro,.rows li,.cards li,.venture,.series,.book,.log,.con,.sec>h3';var els=[].slice.call(document.querySelectorAll(sel));els.forEach(function(e){e.classList.add('rv')});
if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){var e=x.target;var sib=e.parentNode?[].indexOf.call(e.parentNode.children,e):0;e.style.transitionDelay=Math.min(sib,6)*70+'ms';e.classList.add('in');io.unobserve(e);(function(n){setTimeout(function(){n.classList.remove('rv','in');n.style.transitionDelay=''},1400)})(e)}})},{threshold:.12});
els.forEach(function(e){io.observe(e)});
setTimeout(function(){els.forEach(function(e){if(!e.classList.contains('in')){var r=e.getBoundingClientRect();if(r.top<innerHeight)e.classList.add('in')}})},1500);
})();
(function(){var els=[].slice.call(document.querySelectorAll('.figs dt'));
if(!els.length||matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window))return;
function run(e){var s=e.textContent,m=s.match(/^(\D*)(\d[\d,]*)(.*)$/);if(!m)return;var n=+m[2].replace(/,/g,''),t0=null,d=1400;
function f(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/d),v=Math.round(n*(1-Math.pow(1-p,3)));e.textContent=m[1]+v+m[3];if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){run(x.target);io.unobserve(x.target)}})},{threshold:.6});
els.forEach(function(e){io.observe(e)})})();
(function(){var T={en:['Petroleum engineer','Founding leader','Novelist','Lecturer','Bou Saâda','Marseille','Simulation','Books'],fr:['Ingénieur pétrolier','Fondateur-dirigeant','Romancier','Enseignant','Bou Saâda','Marseille','Simulation','Livres'],ar:['مهندس بترول','قائد مؤسِّس','روائي','أستاذ محاضر','بوسعادة','مرسيليا','المحاكاة','كتب']};
document.querySelectorAll('.L[lang]').forEach(function(b){var l=b.getAttribute('lang'),h=b.querySelector('header.top');if(!h||!T[l])return;var s=T[l].map(function(w){return '<span>'+w+'</span>✺'}).join('');var d=document.createElement('div');d.className='ticker';d.setAttribute('lang',l);d.setAttribute('aria-hidden','true');d.innerHTML='<div>'+s+s+s+s+'</div>';h.after(d)})})();
if(new Date()>=new Date(2027,0,1))document.querySelectorAll('.offer').forEach(function(e){e.remove()});
/* countries on an infinity loop, Algeria at the crossing, a plane flying the route */
(function(){
var N=720,pts=[],len=[0],ns='http://www.w3.org/2000/svg',SY=1.25;
function p(t){var k=1+Math.sin(t)*Math.sin(t);return [Math.cos(t)/k,Math.sin(t)*Math.cos(t)/k];}
for(var i=0;i<=N;i++){pts.push(p(i/N*2*Math.PI));if(i)len.push(len[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));}
var L=len[N];
function at(u){var d=((u%1)+1)%1*L,lo=0,hi=N;while(hi-lo>1){var m=(lo+hi)>>1;if(len[m]<d)lo=m;else hi=m;}
var f=(d-len[lo])/(len[hi]-len[lo]||1);return [pts[lo][0]+(pts[hi][0]-pts[lo][0])*f,pts[lo][1]+(pts[hi][1]-pts[lo][1])*f];}
/* list order: Algeria, Oman, Norway, Bahrain, Qatar, France. Gulf on the right, Europe on the left */
var SPOT=[.25,.87,.40,1.0,1.13,.60];
var lists=[].slice.call(document.querySelectorAll('.route'));
lists.forEach(function(o){o.classList.add('loop');
var s=document.createElementNS(ns,'svg');s.setAttribute('aria-hidden','true');s.appendChild(document.createElementNS(ns,'path'));o.insertBefore(s,o.firstChild);
var pl=document.createElementNS(ns,'svg');pl.setAttribute('viewBox','-12 -12 24 24');pl.setAttribute('class','plane');pl.setAttribute('aria-hidden','true');
var shape=document.createElementNS(ns,'path');shape.setAttribute('d','M11 0C11-1 9.6-1.6 8-1.6H3L-2-10H-4.6L-2.2-1.6H-7L-9.2-4.6H-11L-9.8 0L-11 4.6H-9.2L-7 1.6H-2.2L-4.6 10H-2L3 1.6H8C9.6 1.6 11 1 11 0Z');
pl.appendChild(shape);o.appendChild(pl);o.plane=pl;
o.onmouseenter=function(){o.hold=true};o.onmouseleave=function(){o.hold=false};o.u=.25;});
var still=matchMedia('(prefers-reduced-motion: reduce)').matches,last=0;
function frame(now){var dt=last?Math.min(now-last,60):0;last=now;
lists.forEach(function(o){var w=o.clientWidth;if(!w)return;
var d=Math.max(42,Math.min(64,w*.125)),a=(w-d)/2,h=a*.71*SY+d+6;
function xy(u){var c=at(u);return [w/2+a*c[0],h/2+a*SY*c[1]];}
if(o.w!==w){o.w=w;o.style.height=h+'px';o.style.setProperty('--d',d+'px');var q='';for(var i=0;i<=N;i+=6)q+=(i?'L':'M')+(w/2+a*pts[i][0]).toFixed(1)+' '+(h/2+a*SY*pts[i][1]).toFixed(1);o.querySelector('path').setAttribute('d',q);
var li=o.querySelectorAll('li');for(var j=0;j<li.length;j++){var c=xy(SPOT[j]);li[j].style.transform='translate('+(c[0]-d/2)+'px,'+(c[1]-d/2)+'px)';}}
if(!o.hold&&!still)o.u=(o.u+dt/14000)%1;
var P=xy(o.u),Q=xy(o.u+.004),ang=Math.atan2(Q[1]-P[1],Q[0]-P[0])*180/Math.PI,s=d*.7;
o.plane.style.width=o.plane.style.height=s+'px';
o.plane.style.transform='translate('+(P[0]-s/2)+'px,'+(P[1]-s/2)+'px) rotate('+ang+'deg)';
var items=o.querySelectorAll('li');for(var k=0;k<items.length;k++){var S=xy(SPOT[k]);items[k].classList.toggle('here',Math.hypot(S[0]-P[0],S[1]-P[1])<d*.6);}});
requestAnimationFrame(frame);}
requestAnimationFrame(frame);
})();
