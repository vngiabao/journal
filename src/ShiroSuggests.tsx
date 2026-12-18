import {useState} from 'react';
import type {State} from './model';
import type {Mutate} from './GoalControls';
import {addTask} from './ritual/rules';
import {useShiro,setShiroStatus,shiroNight,hourNow,type ShiroItem} from './shiro';

// SHIRO suggests (Dec 18, 2026). SHIRO only proposes; each row is added to today's list by Bao's tap, or let go with
// "Not today" (SHIRO won't ask again). Both can be undone in place. A suggestion already on today's list is never shown.
// At night there are none: SHIRO's day is over.
const norm=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
export function ShiroSuggests({state,mutate,now}:{state:State;mutate:Mutate;now:string}){
 const [items]=useShiro(now),[done,setDone]=useState<Record<number,{status:'accepted'|'dismissed';todo?:string}>>({});
 const [offline,setOffline]=useState(false);
 if(shiroNight(hourNow()))return null;
 const onList=new Set((state.todos??[]).filter(t=>t.date===now&&!t.dismissed).map(t=>norm(t.text)));
 const rows=items.filter(i=>i.kind==='todo'&&(done[i.id]||!onList.has(norm(i.text))));
 if(!rows.length)return null;
 // If SHIRO can't be reached the tap still counts in Reboot (the task stays on the list); only "won't ask again"
 // may not have reached SHIRO, so the row says so plainly instead of failing silently.
 const tell=(ok:boolean)=>{if(!ok)setOffline(true);};
 const add=async(i:ShiroItem)=>{let id='';mutate(s=>{id=addTask(s,now,i.text).id;},'shiro suggestion');setDone(d=>({...d,[i.id]:{status:'accepted',todo:id}}));tell(await setShiroStatus(i.id,'accepted'));};
 const no=async(i:ShiroItem)=>{setDone(d=>({...d,[i.id]:{status:'dismissed'}}));tell(await setShiroStatus(i.id,'dismissed'));};
 const undo=(i:ShiroItem)=>{const was=done[i.id];if(was?.todo)mutate(s=>{s.todos=(s.todos??[]).filter(t=>t.id!==was.todo);},'shiro suggestion undo');
  setDone(d=>{const n={...d};delete n[i.id];return n;});void setShiroStatus(i.id,'open');};
 return <section className="shiro-suggests" aria-label="SHIRO suggests">
  <h2>SHIRO suggests</h2>
  {offline&&<p className="ss-offline" role="status">SHIRO couldn’t be reached. Your list is saved here; SHIRO may ask again tomorrow.</p>}
  <ul>{rows.map(i=>{const d=done[i.id];return <li key={i.id} className={`ss-row ${d?`is-${d.status}`:''}`}>
   {d?<><span role="status" aria-live="polite">{d.status==='accepted'?`${i.text} is on today’s list.`:`Not today: ${i.text}. SHIRO won’t ask again.`}</span><button type="button" className="text-button" onClick={()=>undo(i)}>Undo</button></>
   :<><span className="ss-text">{i.text}{i.source&&<small>{i.source}</small>}</span>
    <button type="button" className="text-button ss-add" aria-label={`Add to today: ${i.text}`} onClick={()=>add(i)}>Add to today</button>
    <button type="button" className="text-button ss-no" aria-label={`Not today: ${i.text}`} onClick={()=>no(i)}>Not today</button></>}
  </li>;})}</ul>
 </section>;
}
