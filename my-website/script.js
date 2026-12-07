(()=>{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const track=$('#track'); track.innerHTML+=track.innerHTML;

// split statement into words
const words=$('#words');
[...words.childNodes].forEach(n=>{
  if(n.nodeType===3){const f=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.append(t);return}const s=document.createElement('span');s.className='w';s.textContent=t;f.append(s)});n.replaceWith(f)}
  else n.classList.add('w');
});
const ws=$$('.w');

function reveal(){
  document.querySelector('main').classList.add('ready');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  $$('[data-reveal]').forEach(el=>io.observe(el));
}

let last=0;
function onScroll(){
  const y=scrollY,h=document.documentElement.scrollHeight-innerHeight,head=$('header');
  $('#progress').style.transform=`scaleX(${h?y/h:0})`;
  head.classList.toggle('solid',y>30);
  head.classList.toggle('hide',y>last&&y>400);last=y;
  const r=words.getBoundingClientRect(),p=(innerHeight*.9-r.top)/(r.height+innerHeight*.35);
  ws.forEach((w,i)=>w.classList.toggle('on',i<p*ws.length));
}
addEventListener('scroll',onScroll,{passive:true});onScroll();

// preloader
const loader=$('#loader'),outline=$('#outline'),pen=$('#pen'),len=outline.getTotalLength();
const dur=reduce?200:2300,start=performance.now();let finished=false;
function finish(){
  if(finished)return;finished=true;
  loader.classList.add('done');document.body.classList.remove('loading');
  setTimeout(reveal,reduce?0:350);setTimeout(()=>loader.remove(),1300);
}
(function tick(now){
  if(finished)return;
  const t=Math.min(Math.max((now-start)/dur,0),1),e=1-Math.pow(1-t,2.2);
  $('#count').textContent=Math.round(e*100);$('#bar').style.transform=`scaleX(${e})`;
  $('#status').textContent=t<.35?'Sketching':t<.7?'Refining':t<1?'Adding colour':'Ready';
  const pt=outline.getPointAtLength(len*Math.min(Math.max((t*dur-200)/1500,0),1));
  pen.setAttribute('transform',`translate(${pt.x} ${pt.y}) rotate(-35)`);
  t<1?requestAnimationFrame(tick):setTimeout(finish,300);
})(start);
setTimeout(finish,4500);
loader.addEventListener('click',finish);

// cursor badge over projects
const dot=$('#dot');
$$('.cover').forEach(c=>{
  c.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;dot.style.translate=`${e.clientX}px ${e.clientY}px`;dot.classList.add('show')});
  c.addEventListener('pointerleave',()=>dot.classList.remove('show'));
});
addEventListener('scroll',()=>dot.classList.remove('show'),{passive:true});
})();
