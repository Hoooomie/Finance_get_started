'use strict';
// Layer motion onto the finished layout so each interaction also works without it.
const atlasMotion=(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const enabled=()=>state.motion&&!reduce.matches;
 const running=new Set();
 const ease='cubic-bezier(.18,.75,.22,1)';
 let dispose=()=>{};
 function sync(){
  if(!enabled())for(const animation of running)animation.cancel();
  document.documentElement.classList.toggle('still',!state.motion);
  const foot=el('[data-act="motion"]'),sea=el('[data-act="sea-motion"]');
  if(foot){
   foot.textContent=state.motion?'关闭动效':'开启动效';
   foot.setAttribute('aria-pressed',state.motion);
  }
  if(sea){
   sea.hidden=reduce.matches;
   sea.title=state.motion?'暂停动效':'开启动效';
   sea.setAttribute('aria-label',sea.title);
   sea.innerHTML=icon(state.motion?'pause':'play');
  }
 }
 reduce.addEventListener('change',sync);
 function play(node,frames,duration=290,delay=0){
  if(!enabled()||!node?.animate)return;
  const animation=node.animate(frames,{duration,easing:ease,delay,fill:'backwards'});
  running.add(animation);
  animation.onfinish=animation.oncancel=()=>running.delete(animation)
 }
 function enter(node,x=0,y=7,duration=290,delay=0){
  play(node,[{transform:'translate('+x+'px,'+y+'px)',opacity:.72},{transform:'none',opacity:1}],duration,delay)
 }
 function watchSea(){
  const sea=el('.sea-art');
  let visible=true;
  const pause=()=>sea.classList.toggle('paused',!visible||document.hidden);
  const watch=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;pause()});
  watch.observe(sea);
  document.addEventListener('visibilitychange',pause);
  pause();
  return ()=>{watch.disconnect();document.removeEventListener('visibilitychange',pause)}
 }
 function watchReading(){
  const mast=el('#mast'),book=el('.unit-content');
  const chapters=all('.toc [data-go]').map(button=>[button,document.getElementById(button.dataset.go)]);
  let last,frame=0;
  function paint(){
   frame=0;
   const top=mast.offsetHeight+25,box=book.getBoundingClientRect();
   const progress=clamp((top-box.top)/Math.max(1,box.height-innerHeight+top),0,1);
   mast.style.setProperty('--read',String(progress));
   const threshold=top+Math.min(100,innerHeight*.15);
   let active;
   for(const [button,section] of chapters){
    if(section.getBoundingClientRect().top<=threshold)active=button
   }
   if(progress>=1)active=chapters[chapters.length-1][0];
   if(last!==active){
    last?.removeAttribute('aria-current');
    active?.setAttribute('aria-current','location');
    last=active
   }
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
  const observer=new ResizeObserver(schedule);
  observer.observe(book);
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  paint();
  return ()=>{
   observer.disconnect();
   window.removeEventListener('scroll',schedule);
   window.removeEventListener('resize',schedule);
   cancelAnimationFrame(frame);
   mast.style.removeProperty('--read')
  }
 }
 function mount(from,year,renew){
  dispose();
  sync();
  dispose=mode==='lesson'?watchReading():mode==='home'?watchSea():()=>{};
  if(!renew||!enabled())return;
  if(mode==='lesson'){
   enter(el('.unit-title>div'),0,10,360);
   play(el('.unit-title img'),[{transform:'scale(1.055) translateX(1.5%)'},{transform:'none'}],610)
  }else if(mode==='history'){
   const dir=from==='history'&&+lastYear<+year?-1:1;
   enter(el('.history-art>div'),dir*18,0,380);
   enter(el('.history-text'),dir*10,0,320,36);
   play(el('.history-art img'),[{transform:'scale(1.045) translateX('+dir*1.7+'%)'},{transform:'none'}],480)
  }else if(mode==='lab'&&arg){
   enter(el('.lab-out'),0,9,340)
  }
 }
 function layout(id){
  const grid=el('.course-grid'),cards=all('.lesson-card',grid);
  const before=cards.map(card=>card.getBoundingClientRect());
  grid.classList.toggle('list-mode',id==='list');
  all('[data-layout]').forEach(button=>button.setAttribute('aria-pressed',button.dataset.layout===id));
  if(!enabled())return;
  cards.forEach((card,i)=>{
   const r=card.getBoundingClientRect(),delta=before[i].top-r.top;
   if(r.top>innerHeight||r.bottom<0||(!delta&&before[i].width===r.width))return;
   enter(card,0,clamp(delta,-16,16),290,Math.min(i*26,100))
  })
 }
 // Read the current visual length before replacing the chart, including mid-transition.
 function measure(out){
  if(!enabled())return null;
  return {label:el('.metric strong',out)?.textContent,bars:all('.track i',out).map(bar=>bar.getBoundingClientRect().width/(bar.parentNode.getBoundingClientRect().width||1))}
 }
 function changed(out,old){
  if(!old||!enabled())return;
  const number=el('.metric strong',out);
  if(old.label&&number?.textContent!==old.label){
   enter(number,0,6,240);
   enter(el('.curve svg',out),0,4,290);
   const sticky=el('.live-summary strong',out.closest('.lab'));
   if(sticky?.offsetWidth)enter(sticky,0,4,200)
  }
  all('.track i',out).forEach((bar,i)=>{
   const from=old.bars[i];
   const to=Number(bar.style.transform.slice(7,-1));
   if(Number.isFinite(from)&&Math.abs(from-to)>.0002)play(bar,[{transform:'scaleX('+from+')'},{transform:bar.style.transform}],340)
  })
 }
 return {enabled,sync,mount,enter,layout,measure,changed}
})();
