// SHIRO's suggestions for Reboot (Dec 18, 2026; Bao: "Integrate shiro to that"; the Brain: one tap, nothing auto-added).
// SHIRO writes rows into public.reboot_suggestions with Bao's own Google session (owner-only RLS, see
// supabase/reboot-suggestions.sql). This Worker, already behind Cloudflare Access for the owner only, reads them for the
// app and records Bao's tap (accepted / dismissed, or back to open for Undo). Status is never set by SHIRO.
// GET  /api/shiro          -> {items:[{id,kind,text,source,for_date}]}  open rows for yesterday..tomorrow, not expired
// POST /api/shiro/<id>     -> body {status:'accepted'|'dismissed'|'open'}; same-origin + X-Reboot-Sync header required
const json=(body,status=200)=>Response.json(body,{status});
export async function shiroRequest(request,env){
 const url=new URL(request.url),path=url.pathname;
 if(!env.SUPABASE_URL||!env.SUPABASE_SECRET_KEY)return json({items:[]},200);
 if(!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(env.SUPABASE_URL))return json({error:'Invalid configuration.'},503);
 const api=(p,options={})=>fetch(env.SUPABASE_URL+p,{...options,headers:{apikey:env.SUPABASE_SECRET_KEY,...(env.SUPABASE_SECRET_KEY.startsWith('eyJ')?{Authorization:`Bearer ${env.SUPABASE_SECRET_KEY}`}:{}),...options.headers},signal:AbortSignal.timeout(15000)});
 try{
  if(path==='/api/shiro'){
   if(request.method!=='GET')return json({error:'Method not allowed'},405);
   const day=url.searchParams.get('day');
   if(!/^\d{4}-\d{2}-\d{2}$/.test(day??''))return json({error:'day=YYYY-MM-DD required.'},400);
   const d=new Date(day+'T12:00:00Z'),from=new Date(d.getTime()-864e5).toISOString().slice(0,10),to=new Date(d.getTime()+864e5).toISOString().slice(0,10);
   const q=`/rest/v1/reboot_suggestions?status=eq.open&for_date=gte.${from}&for_date=lte.${to}&expires_at=gt.${encodeURIComponent(new Date().toISOString())}&select=id,kind,text,source,for_date&order=created_at.asc&limit=12`;
   const response=await api(q);
   // The table may not exist yet (before Bao's yes for the migration): show nothing, never an error.
   if(response.status===404||response.status===400)return json({items:[]});
   if(!response.ok)throw new Error('backend');
   const rows=await response.json();
   return json({items:rows.filter(r=>['todo','event','brief'].includes(r.kind)).map(({id,kind,text,source,for_date})=>({id,kind,text:String(text).slice(0,300),source:String(source??'').slice(0,200),for_date}))});
  }
  const match=path.match(/^\/api\/shiro\/(\d{1,18})$/);if(!match)return json({error:'Not found'},404);
  if(request.method!=='POST')return json({error:'Method not allowed'},405);
  if(request.headers.get('Origin')!==url.origin||request.headers.get('X-Reboot-Sync')!=='1')return json({error:'Same-origin request required.'},403);
  let body;try{body=await request.json();}catch{return json({error:'Invalid JSON.'},400);}
  if(!['accepted','dismissed','open'].includes(body?.status))return json({error:'Invalid status.'},400);
  const response=await api(`/rest/v1/reboot_suggestions?id=eq.${match[1]}`,{method:'PATCH',headers:{'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({status:body.status})});
  if(!response.ok)throw new Error('backend');
  return json({saved:true});
 }catch{return json({error:'SHIRO is unavailable right now.'},502);}
}
