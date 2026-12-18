import {describe,it,expect,vi,afterEach} from 'vitest';
import {shiroRequest} from '../worker/shiro.mjs';
const env={SUPABASE_URL:'https://test.supabase.co',SUPABASE_SECRET_KEY:'sb_secret_test'};
const base='https://journal.gbaonvo.com';
const post=(id,body,headers={})=>new Request(`${base}/api/shiro/${id}`,{method:'POST',headers:{Origin:base,'X-Reboot-Sync':'1','Content-Type':'application/json',...headers},body:JSON.stringify(body)});
afterEach(()=>vi.unstubAllGlobals());
describe('SHIRO suggestions gateway',()=>{
 it('shows nothing when unconfigured or before the table exists',async()=>{
  expect(await (await shiroRequest(new Request(base+'/api/shiro?day=2026-12-18'),{})).json()).toEqual({items:[]});
  vi.stubGlobal('fetch',vi.fn(async()=>new Response('{}',{status:404})));
  expect(await (await shiroRequest(new Request(base+'/api/shiro?day=2026-12-18'),env)).json()).toEqual({items:[]});
 });
 it('reads only open rows in the day window and never leaks the key',async()=>{
  const f=vi.fn(async()=>Response.json([{id:7,kind:'todo',text:'Book the dentist',source:'SHIRO',for_date:'2026-12-18',uid:'x',status:'open'},{id:8,kind:'weird',text:'x',for_date:'2026-12-18'}]));
  vi.stubGlobal('fetch',f);
  const res=await shiroRequest(new Request(base+'/api/shiro?day=2026-12-18'),env),body=await res.json();
  expect(body.items).toEqual([{id:7,kind:'todo',text:'Book the dentist',source:'SHIRO',for_date:'2026-12-18'}]);
  const q=String(f.mock.calls[0][0]);
  expect(q).toContain('status=eq.open');expect(q).toContain('for_date=gte.2026-12-17');expect(q).toContain('for_date=lte.2026-12-19');
  expect(JSON.stringify(body)).not.toContain('sb_secret');
 });
 it('needs a day',async()=>{expect((await shiroRequest(new Request(base+'/api/shiro'),env)).status).toBe(400);});
 it('records a tap only from the same origin, with a valid status',async()=>{
  const f=vi.fn(async()=>new Response(null,{status:204}));vi.stubGlobal('fetch',f);
  expect((await shiroRequest(post(7,{status:'accepted'},{Origin:'https://evil.test'}),env)).status).toBe(403);
  expect((await shiroRequest(post(7,{status:'deleted'}),env)).status).toBe(400);
  expect((await shiroRequest(post('7;drop',{status:'accepted'}),env)).status).toBe(404);
  const ok=await shiroRequest(post(7,{status:'dismissed'}),env);expect(ok.status).toBe(200);
  expect(String(f.mock.calls[0][0])).toContain('/rest/v1/reboot_suggestions?id=eq.7');
  expect(JSON.parse(f.mock.calls[0][1].body)).toEqual({status:'dismissed'});
 });
});
