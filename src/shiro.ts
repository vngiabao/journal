import {useEffect,useState} from 'react';

// SHIRO's suggestions (Dec 18, 2026): read through the Worker's /api/shiro, which is behind Cloudflare Access.
// SHIRO only proposes; nothing lands in Reboot until Bao taps "Add to today". When SHIRO is down or the table isn't
// live yet, the list is simply empty and nothing on the page says so.
export type ShiroItem={id:number;kind:'todo'|'event'|'brief';text:string;source:string;for_date:string};

// Local development has no Worker. ?shiro=demo shows made-up sample items so the design can be checked; never real data.
const DEMO:ShiroItem[]=[
 {id:-1,kind:'brief',text:'A light morning. The application is due Sunday.',source:'SHIRO',for_date:''},
 {id:-2,kind:'event',text:'2:00 pm Office hours',source:'Calendar',for_date:''},
 {id:-3,kind:'todo',text:'Book the dentist',source:'From your mail',for_date:''},
 {id:-4,kind:'todo',text:'Reply to the recruiter',source:'From your mail',for_date:''},
];
const demo=()=>{try{return import.meta.env.DEV&&new URLSearchParams(location.search).get('shiro')==='demo';}catch{return false;}};

export function useShiro(day:string){
 const [items,setItems]=useState<ShiroItem[]>([]);
 useEffect(()=>{let live=true;
  if(demo()){setItems(DEMO.map(x=>({...x,for_date:day})));return;}
  fetch(`/api/shiro?day=${day}`,{cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(10000)})
   .then(r=>r.ok?r.json():{items:[]}).then(b=>{if(live)setItems(Array.isArray(b?.items)?b.items:[]);}).catch(()=>{});
  return()=>{live=false;};
 },[day]);
 return [items,setItems] as const;
}

// Records Bao's tap. Demo items are never sent anywhere.
export async function setShiroStatus(id:number,status:'accepted'|'dismissed'|'open'){
 if(id<0)return true;
 try{const r=await fetch(`/api/shiro/${id}`,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','X-Reboot-Sync':'1'},body:JSON.stringify({status})});return r.ok;}catch{return false;}
}

// At night SHIRO's day is over: no suggestions and no calendar lines that already passed; only a short brief line.
export const shiroNight=(hour:number)=>hour>=21||hour<5;
// Local development only: ?hour=9 previews another time of day (never in production builds).
export const hourNow=()=>{try{const h=import.meta.env.DEV?Number(new URLSearchParams(location.search).get('hour')??NaN):NaN;return Number.isInteger(h)&&h>=0&&h<24?h:new Date().getHours();}catch{return new Date().getHours();}};
