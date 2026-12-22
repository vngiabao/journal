// Keeps the installed app current behind Cloudflare Access.
// The service worker serves the app from cache, so an expired Access sign-in is never noticed:
// the browser's own update check for /sw.js gets redirected to the sign-in page, fails quietly,
// and the old version stays forever. Here we check /sw.js ourselves:
// - signed in: ask the browser to update (autoUpdate then reloads onto the new version);
// - sign-in expired, at app open only: go through /api/refresh (never served from cache),
//   which signs in again and comes straight back. Journal data lives in IndexedDB and is untouched.
// - offline: do nothing.
const REFRESH_KEY='reboot-refresh-at';
const HOUR=60*60*1000;

async function signedIn(swUrl:string):Promise<boolean|null>{
 try{
  const res=await fetch(swUrl,{cache:'no-store',redirect:'manual',credentials:'same-origin'});
  if(res.type==='opaqueredirect'||res.status===401||res.status===403)return false;
  return res.ok;
 }catch{return null;} // offline
}

function refreshSignIn(){
 const last=Number(sessionStorage.getItem(REFRESH_KEY)||0);
 if(Date.now()-last<10*60*1000)return; // never loop
 sessionStorage.setItem(REFRESH_KEY,String(Date.now()));
 location.replace('/api/refresh');
}

export function watchForUpdates(swUrl:string,reg:ServiceWorkerRegistration|undefined){
 if(!reg)return;
 const check=async(atOpen:boolean)=>{
  const ok=await signedIn(swUrl);
  if(ok===true){reg.update().catch(()=>{});return;}
  if(ok===false&&atOpen)refreshSignIn();
 };
 void check(true);
 setInterval(()=>void check(false),HOUR);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')void check(false);});
}
