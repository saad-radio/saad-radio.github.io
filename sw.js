// خدمة الإذاعة: تشغيل بدون نت + تنبيه قبل يوم الإذاعة
const C='radio-v2';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin)return;
 e.respondWith(fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(res=>{if(res.ok){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});
const addD=(s,n)=>{const a=s.split('-');return new Date(Date.UTC(+a[0],+a[1]-1,+a[2]+n)).toISOString().slice(0,10)};
const DN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس'];
async function check(){
 const mc=await caches.open('radio-me');const mr=await mc.match('me');if(!mr)return;const {k}=await mr.json();if(!k)return;
 const t=await (await fetch('d.js',{cache:'no-store'})).text();const g={};new Function('self',t)(g);const D=g.RDdec();
 const now=new Date(Date.now()+3*36e5),td=now.toISOString().slice(0,10),tm=addD(td,1),h=now.getUTCHours();
 const L=(D.sc[k]||[]).map(x=>({d:x[0],j:x[1],dt:addD(D.wk,x[0])})).filter(x=>x.dt==tm||(x.dt==td&&h<7));
 if(!L.length)return;const x=L[0],id=x.dt+'|'+x.j;const nr=await mc.match('sent');const S=nr?await nr.json():[];if(S.includes(id))return;
 await self.registration.showNotification('📣 عندك إذاعة '+(x.dt==tm?'بكرة':'اليوم')+'!',{body:'فقرتك: '+D.em[x.j]+' '+D.sg[x.j]+'، افتح الإذاعة وتدرّب عليها 💪',icon:'icon-v2-192.png',badge:'icon-v2-192.png',lang:'ar',dir:'rtl',tag:'radio-'+id});
 S.push(id);await mc.put('sent',new Response(JSON.stringify(S.slice(-20))));
}
self.addEventListener('periodicsync',e=>{if(e.tag=='radio-check')e.waitUntil(check().catch(()=>{}))});
self.addEventListener('message',e=>{if(e.data=='check')e.waitUntil?e.waitUntil(check().catch(()=>{})):check().catch(()=>{})});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={b:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.t||'📣 إذاعة المدرسة',{body:d.b||'',icon:'icon-v2-192.png',badge:'icon-v2-192.png',lang:'ar',dir:'rtl',tag:d.tag||'radio',renotify:true,data:{u:d.u||''}}))});
// تنبيه الشات يفتح الشات نفسه
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.u)||'';e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if('focus' in c){if(u)c.postMessage({go:'chat'});return c.focus()}}return self.clients.openWindow(u||'./')}))});
