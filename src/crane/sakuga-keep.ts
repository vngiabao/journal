import {gsap} from '../motion';

/*
 * Sakuga keep, brought over from the Figma contest's Reboot daily (Dec 1 2026, the crane wall redesign).
 * On a fresh keep (a to-do, a promise or a frog), the paper ring squashes and springs, six ink speed lines snap out
 * and vanish, and a few paper flecks pop and shrink away. Under 500ms. It listens in the capture phase, so it sees
 * the row before React marks it checked. It adds nothing to components and removes everything it creates.
 * Skipped under reduced motion.
 */

const SVG_NS='http://www.w3.org/2000/svg';
const KEEP='.check-action:not(.checked), .promise:not(.success) .check-action, .frog-card button[aria-pressed="false"]';

function layer(){
 let el=document.getElementById('sakuga-layer');
 if(!el){el=document.createElement('div');el.id='sakuga-layer';el.setAttribute('aria-hidden','true');document.body.appendChild(el);}
 return el;
}

// Plain to-dos are kept many times a day, so they get only the ring's squash (emil: frequent actions stay quiet).
// The frog, an A task and a promise get the whole impact frame.
function squash(ring:HTMLElement){
 gsap.timeline().fromTo(ring,{scaleX:1,scaleY:1},{scaleX:1.08,scaleY:.86,duration:.06,ease:'power2.out'})
  .to(ring,{scaleX:.96,scaleY:1.06,duration:.11,ease:'expo.out'}).to(ring,{scaleX:1,scaleY:1,duration:.11,ease:'sine.inOut',clearProps:'transform,scale'});
}

function burst(check:HTMLElement,big:boolean){
 const ring=check.querySelector<HTMLElement>('.check-box')??check,r=ring.getBoundingClientRect();
 const cx=r.left+r.width/2,cy=r.top+r.height/2,radius=r.width/2,size=big?1.25:1,count=big?8:6,inner=radius+5*size,length=11*size;
 const root=document.createElement('div');root.className='sakuga-keep';root.style.transform=`translate(${cx}px, ${cy}px)`;
 const svg=document.createElementNS(SVG_NS,'svg');svg.setAttribute('width','1');svg.setAttribute('height','1');
 const lines:SVGLineElement[]=[],offset=Math.random()*(Math.PI/count);
 for(let i=0;i<count;i++){
  const a=offset+(i/count)*Math.PI*2,len=length*(i%2?.75:1),cos=Math.cos(a),sin=Math.sin(a),line=document.createElementNS(SVG_NS,'line');
  line.setAttribute('x1',String(cos*inner));line.setAttribute('y1',String(sin*inner));
  line.setAttribute('x2',String(cos*(inner+len)));line.setAttribute('y2',String(sin*(inner+len)));
  line.style.stroke=i%2?'var(--gold-text)':'var(--blue)';
  const w=(i%2?2:2.5)*size;line.setAttribute('stroke-width',String(w));line.dataset.width=String(w);
  line.setAttribute('stroke-dasharray',`${len} ${len}`);line.setAttribute('stroke-dashoffset',String(len));
  svg.appendChild(line);lines.push(line);
 }
 root.appendChild(svg);
 const flecks=Array.from({length:big?4:3},(_,i)=>{const f=document.createElement('i');f.className='sakuga-keep-fleck';f.style.background=i%2?'var(--sheet)':'var(--sky)';root.appendChild(f);return f;});
 layer().appendChild(root);
 const cleanup=()=>root.remove(),safety=window.setTimeout(cleanup,900);
 const tl=gsap.timeline({onComplete:()=>{window.clearTimeout(safety);cleanup();}});
 // Squash 60ms, stretch back 110ms, settle by 280ms.
 tl.fromTo(ring,{scaleX:1,scaleY:1},{scaleX:1.08,scaleY:.86,duration:.06,ease:'power2.out'},0)
  .to(ring,{scaleX:.96,scaleY:1.06,duration:.11,ease:'expo.out'},.06)
  .to(ring,{scaleX:1,scaleY:1,duration:.11,ease:'sine.inOut',clearProps:'transform,scale'},.17);
 // Lines on the rebound: draw 110ms, erase past the round cap 150ms.
 lines.forEach(line=>{const len=Number(line.getAttribute('stroke-dashoffset'));
  tl.to(line,{strokeDashoffset:0,duration:.11,ease:'power3.out'},.05)
   .to(line,{strokeDashoffset:-(len+Number(line.dataset.width||0)),duration:.15,ease:'power2.in'},.16);});
 // Flecks pop 16-24px, then drift down as they shrink away (drawn, not faded).
 const fo=Math.random()*Math.PI*2;
 flecks.forEach((f,i)=>{const a=fo+(i/flecks.length)*Math.PI*2+gsap.utils.random(-.3,.3),reach=radius+gsap.utils.random(16,24)*size,x=Math.cos(a)*reach,y=Math.sin(a)*reach,spin=gsap.utils.random(-120,120);
  tl.fromTo(f,{x:Math.cos(a)*radius,y:Math.sin(a)*radius,scale:.4,rotation:0},{x,y,scale:1,rotation:spin*.6,duration:.16,ease:'power3.out'},.05)
   .to(f,{y:y+7,rotation:spin,scale:0,duration:.24,ease:'power1.in'},.21);});
}

function onClick(e:MouseEvent){
 const t=e.target;if(!(t instanceof Element))return;
 const check=t.closest<HTMLElement>(KEEP);if(!check||(check as HTMLButtonElement).disabled)return;
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const ring=check.querySelector<HTMLElement>('.check-box')??check;
 const big=!!check.closest('.frog-card, .is-A'),promise=!!check.closest('.promise');
 if(big||promise)burst(check,big);else squash(ring);
}

const KEY='__rebootSakugaKeep',scope=window as unknown as Record<string,((e:MouseEvent)=>void)|undefined>;
if(scope[KEY])document.removeEventListener('click',scope[KEY]!,true);
scope[KEY]=onClick;document.addEventListener('click',onClick,true);
