/* Home page: the portrait circle stays on screen while you scroll. */
(function(){
  var items=[].map.call(document.querySelectorAll('.L .portrait.main'),function(fig){
    var orb=document.createElement('div');orb.className='orb';
    while(fig.firstChild)orb.appendChild(fig.firstChild);
    fig.appendChild(orb);
    var block=fig.closest('.L'),own=fig.closest('section'),all=[].slice.call(block.querySelectorAll('main>section'));
    return {fig:fig,orb:orb,block:block,below:all.slice(all.indexOf(own)+1)};
  });
  function reset(it){it.orb.removeAttribute('style');it.orb.classList.remove('float','dock')}
  function place(it){
    var f=it.fig.getBoundingClientRect();
    if(!f.width){reset(it);return}              /* hidden language */
    var vw=document.documentElement.clientWidth,vh=innerHeight,y=scrollY,
        rtl=it.block.dir==='rtl',W=f.width,top=f.top+y,left=f.left,
        wide=vw>=900,S=60,rail=0,i;
    var main=it.block.querySelector('main'),m=main.getBoundingClientRect(),
        pad=parseFloat(getComputedStyle(main).paddingLeft)||0,gutter=m.left+pad;
    if(wide){S=Math.max(120,Math.min(240,gutter-60));rail=Math.max(0,S+44-gutter)}
    for(i=0;i<it.below.length;i++)if(!it.below[i].classList.contains('intro'))it.below[i].style.marginInlineStart=rail?rail+'px':'';
    var cx,cy,s;
    if(wide){
      if(y<=0){reset(it);return}
      /* Stay full size until the next section reaches the circle, then shrink just enough to keep clear of it. */
      var x0=left+W/2,y0=top+W/2,
          edge=gutter+rail,side=Math.max(S/2+18,edge-S/2-28),
          x1=rtl?vw-side:side,y1=Math.min(y0,vh-S/2-24),
          next=it.below.length?it.below[0].getBoundingClientRect().top:Infinity,
          size=Math.max(S,Math.min(W,2*(next-30-y0))),
          p=W>S?(W-size)/(W-S):1;
      cx=x0+(x1-x0)*p;cy=y0+(y1-y0)*p;s=size/W;
      it.orb.classList.add('float');it.orb.classList.remove('dock');
    }else{
      if(y<top+W*0.55){reset(it);return}         /* small screens: dock only once it has scrolled away */
      cx=rtl?vw-12-S/2:12+S/2;cy=vh-12-S/2;s=S/W;
      it.orb.classList.add('float','dock');
    }
    it.orb.style.width=it.orb.style.height=W+'px';
    it.orb.style.left=(cx-W/2)+'px';it.orb.style.top=(cy-W/2)+'px';
    it.orb.style.transform='scale('+s+')';
  }
  var wait=false;
  function run(){if(wait)return;wait=true;requestAnimationFrame(function(){wait=false;items.forEach(place)})}
  addEventListener('scroll',run,{passive:true});addEventListener('resize',run);
  addEventListener('load',run);addEventListener('hashchange',run);
  document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.sw'))setTimeout(run,60)});
  run();
})();
