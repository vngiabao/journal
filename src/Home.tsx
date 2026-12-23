import {useEffect,useRef,useState} from 'react';
import {gsap,useGSAP,motionOK,whenMotionOK} from './motion';
import type {State} from './model';
import type {Mutate} from './GoalControls';
import {MorningQuote} from './Todo';
import {label} from './dates';
import {journey,dayLine} from './bond/journey';
import {activeRitual,ritualOf,suggestFrog,todaysTasks,afterFrog} from './ritual/rules';
import {companionFor} from './Art';
import {useShiro,shiroNight,hourNow} from './shiro';
import './home.css';

// Home, the front door (Dec 18, 2026 upgrade; DESIGN-TASTE "Every site opens on a home screen"). The contest's crane
// wall in Reboot's own world: this week's show-up days hang as cranes on the rail, Sayo walks in and sets today's page
// down, then one line and one way in. SHIRO's note is the paper she brings. Bond keeps chasing the cursor (PocketPets).
const FRAMES=[...[1,2,3,4,5,6].map(n=>[`/art/sayo/opening/in-${n}.webp`,.09] as const),...[1,2,3].map(n=>[`/art/sayo/opening/set-${n}.webp`,.12] as const)];
const SEEN='reboot-home-moment';

// Sayo's idle breath (Bao picked clip A, Dec 18: "Ship A"; Dreamina Seedance 2.5 from the approved hello still).
// One 4 s breath per visit (WCAG 2.2.2: no motion longer than 5 s without a pause control), then she rests on the
// drawn still. It loads only after the page is idle and the tab is visible, on wide screens with motion allowed and a
// browser that plays VP9 with transparency; it stops at once if reduced motion turns on or the window gets narrow.
function IdleClip({onPlaying}:{onPlaying:(v:boolean)=>void}){
 const [on,setOn]=useState(false);
 useEffect(()=>{
  const narrow=window.matchMedia('(max-width:720px)'),calm=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(!motionOK()||narrow.matches)return;
  if(!document.createElement('video').canPlayType('video/webm; codecs="vp9"'))return;
  let id=0;const idle='requestIdleCallback' in window;
  const go=()=>{if(document.visibilityState!=='visible')return;document.removeEventListener('visibilitychange',go);
   id=idle?window.requestIdleCallback(()=>setOn(true),{timeout:2500}):window.setTimeout(()=>setOn(true),1200);};
  const stop=()=>{if(narrow.matches||calm.matches){setOn(false);onPlaying(false);}};
  narrow.addEventListener('change',stop);calm.addEventListener('change',stop);
  if(document.visibilityState==='visible')go();else document.addEventListener('visibilitychange',go);
  return()=>{if(idle)window.cancelIdleCallback(id);else clearTimeout(id);document.removeEventListener('visibilitychange',go);
   narrow.removeEventListener('change',stop);calm.removeEventListener('change',stop);onPlaying(false);};
 },[onPlaying]);
 if(!on)return null;
 return <video className="home-sayo-clip" src="/art/sayo/motion/idle.webm" muted autoPlay playsInline preload="auto"
  // Some browsers play VP9 but drop its transparency (a black box): check a corner pixel before showing her.
  onPlaying={e=>{const v=e.currentTarget;try{const c=document.createElement('canvas');c.width=c.height=4;const x=c.getContext('2d',{willReadFrequently:true});
   x?.drawImage(v,0,0,8,8,0,0,4,4);const a=x?.getImageData(0,0,1,1).data[3]??0;if(a>8){onPlaying(false);setOn(false);return;}}catch{/* unreadable: trust the codec check */}
   onPlaying(true);}} onEnded={()=>{onPlaying(false);window.setTimeout(()=>setOn(false),400);}} onError={()=>{onPlaying(false);setOn(false);}}/>;
}

function greeting(name?:string){const h=hourNow(),part=h<5?'Still up':h<12?'Good morning':h<17?'Good afternoon':'Good evening';return name?.trim()?`${part}, ${name.trim()}`:part;}

export function Home({state,mutate,now,go}:{state:State;mutate:Mutate;now:string;go:(p:string)=>void}){
 const hour=hourNow(),night=shiroNight(hour),j=journey(state,now),ritual=activeRitual(state,now,hour);
 const closed=!!ritualOf(state,now)?.evening,frog=suggestFrog(state,now);
 const rest=night?'/art/sayo/sayo-wind-down.webp':'/art/sayo/opening/hello.webp';
 const [items]=useShiro(now),brief=night?undefined:items.find(i=>i.kind==='brief'),event=night?undefined:items.find(i=>i.kind==='event'),todos=night?0:items.filter(i=>i.kind==='todo').length;
 const sayoLine=companionFor(state,now).line;
 // Bao's pick, Dec 18: on big screens the open wall carries the day itself, the frog first and the next three, as a
 // second paper slip beside the door. Daytime only; tasks stay read-only here and open on Today.
 const chosen=todaysTasks(state,now).find(t=>t.frog),dayFrog=chosen??(frog&&!frog.done?frog:undefined),next=afterFrog(state,now).filter(t=>t.id!==dayFrog?.id&&!t.auto).slice(0,3);
 const showDay=!night&&!closed&&(!!dayFrog||next.length>0);
 const todayIdx=(new Date(now+'T12:00:00').getDay()+6)%7;
 // The one way in, from where the day stands.
 const action=night&&!closed&&ritual!=='evening'?{label:'Open today',line:`${dayLine(j)}. It’s late. Rest now; today will keep.`}
  :closed?{label:'See my day',line:`${dayLine(j)}. Today is closed. See you in the morning.`}
  :ritual==='evening'?{label:'Close my day',line:`${dayLine(j)}.`}
  :ritual==='morning'?{label:'Plan my morning',line:`${dayLine(j)}. ${frog?'Your frog is waiting.':'Pick today’s frog.'}`}
  :{label:'Open today',line:`${dayLine(j)}. ${frog&&!frog.done?`Frog first: ${frog.text}`:'Today is planned.'}`};
 const root=useRef<HTMLDivElement>(null),img=useRef<HTMLImageElement>(null);
 const [clip,setClip]=useState(false);
 const [walking,setWalking]=useState(()=>{try{return motionOK()&&sessionStorage.getItem(SEEN)!=='seen';}catch{return false;}});
 // Sayo's Delivery walk-in, once per session: 6 walk frames at 90ms, 3 set-down frames at 120ms, then her pose.
 // Text rises 8px over 300ms, 50ms apart (emil, Dec 18). Any tap or key jumps to the end. Frames preload first,
 // with a 700ms fallback so the page never waits on art.
 useGSAP(()=>{if(!walking||!img.current)return;
  const el=img.current,tl=gsap.timeline({paused:true,onComplete:end});
  FRAMES.forEach(([src,d])=>tl.call(()=>{el.src=src;}).to({},{duration:d}));
  tl.call(()=>{el.src=rest;});
  // The words never wait on the art: they rise at once (motion only), and only Sayo's frames wait for preload.
  const mm=whenMotionOK(()=>{gsap.from('.home-front > *',{y:8,autoAlpha:0,duration:.3,ease:'enter',stagger:.05});gsap.from('.home-note',{autoAlpha:0,duration:.2,ease:'enter',delay:.2});});
  let timer=0;
  Promise.race([Promise.all(FRAMES.map(([src])=>{const i=new Image();i.src=src;return i.decode().catch(()=>{});})),new Promise(r=>{timer=window.setTimeout(r,700);})]).then(()=>{clearTimeout(timer);tl.play(0);});
  function end(){try{sessionStorage.setItem(SEEN,'seen');}catch{/* private mode */}setWalking(false);off();}
  const skip=()=>{tl.progress(1);};
  function off(){removeEventListener('pointerdown',skip);removeEventListener('keydown',skip);}
  addEventListener('pointerdown',skip);addEventListener('keydown',skip);
  return()=>{off();clearTimeout(timer);tl.kill();mm.revert();};
 },{scope:root,dependencies:[]});
 // Touching a crane swings it on its hook (spring), the way a real one would.
 useEffect(()=>{const r=root.current;if(!r||!motionOK())return;
  if(!window.matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  const swing=(e:Event)=>{const c=(e.target as Element).closest('.hr-crane');if(c&&!gsap.isTweening(c))gsap.fromTo(c,{rotation:0},{keyframes:{rotation:[9,-6,3,-1,0]},duration:1.1,ease:'none',transformOrigin:'50% 0%'});};
  r.addEventListener('pointerover',swing);return()=>r.removeEventListener('pointerover',swing);},[]);
 return <div ref={root} className={`home-page ${night?'is-night':''}`} data-own-motion>
  <div className="home-rail" role="img" aria-label={`${j.weekCount} of 7 days shown up this week${j.today?', today included':', today not yet'}.`}>
   {j.week.map((kept,i)=><span key={i} className={`hr-hook ${kept?'hr-crane':''} ${i===todayIdx?'is-today':''} ${i>todayIdx?'is-ahead':''}`} data-n={i%3}><i>{'MTWTFSS'[i]}</i></span>)}
  </div>
  <div className="home-door">
   <section className="home-front">
    <p className="dateline">{label(now,{weekday:'long',month:'long',day:'numeric'})}</p>
    <h1 className="home-greet">{greeting(state.settings.name)}.</h1>
    <p className="home-line">{action.line}</p>
    <button type="button" className="button home-go" onClick={()=>go('Today')}>{action.label}</button>
   </section>
   {/* Bao, Dec 18: "do you have all the features of the old reboot? Like the planning and quote of the day?" Today's
       line from the old Today opens the front door too (the same editable line; Today keeps it as well). */}
   <section className="home-quote" aria-label="Today’s line"><MorningQuote state={state} mutate={mutate} now={now}/></section>
   {(brief||event||todos>0)?<aside className="home-note" aria-label="Sayo brought a note from SHIRO">
    <p className="hn-from">From SHIRO</p>
    {brief&&<p className="hn-say">{brief.text}</p>}
    {event&&<p className="hn-cal">{event.text}</p>}
    {todos>0&&<button type="button" className="text-button" onClick={()=>go('Today')}>{todos} {todos===1?'suggestion':'suggestions'} for today</button>}
   </aside>:<aside className="home-note is-sayo" aria-label="Sayo"><p className="hn-say">{sayoLine}</p></aside>}
   {showDay&&<section className="home-day" aria-label="Today's frog and next three">
    {dayFrog&&<><p className="hd-label">{chosen?.done?'Frog done':chosen?'Today’s frog':'Suggested frog'}</p><p className="hd-frog">{dayFrog.text}</p></>}
    {next.length>0&&<><p className="hd-label">Then</p><ol className="hd-next">{next.map(t=><li key={t.id}>{t.text}</li>)}</ol></>}
   </section>}
  </div>
  <div className={`home-sayo ${clip?'is-clip':''}`} aria-hidden="true"><img ref={img} src={walking?FRAMES[0][0]:rest} alt=""/>{!walking&&!night&&<IdleClip onPlaying={setClip}/>}</div>
 </div>;
}
