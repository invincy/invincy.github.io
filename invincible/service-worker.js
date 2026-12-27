// Invincible release 2026.12.27.1
// Pages always come from the network. Without one, show a clear message; never cache account content.
const OFFLINE='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Invincible · Offline</title><body style="margin:0;min-height:100dvh;display:grid;place-content:center;gap:12px;padding:24px;box-sizing:border-box;background:#060b14;color:#eaf5fc;font:17px/1.6 system-ui"><h1 style="margin:0;font-size:30px">You’re offline</h1><p style="margin:0;max-width:34ch;color:#aac1d0">Invincible opens again once you’re connected. Your saved data has not changed.</p><a href="" style="justify-self:start;padding:12px 20px;border-radius:12px;background:#75e9ff;color:#06121b;font-weight:600;text-decoration:none">Try again</a></body></html>';
self.addEventListener("install",event=>event.waitUntil(self.skipWaiting()));
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));
self.addEventListener("fetch",event=>{if(event.request.mode!=="navigate")return;event.respondWith(fetch(event.request).catch(()=>new Response(OFFLINE,{status:503,headers:{"Content-Type":"text/html;charset=utf-8","Cache-Control":"no-store"}})))});
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting()});
