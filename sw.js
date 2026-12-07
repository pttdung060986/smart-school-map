// Service worker: chạy offline. Tăng số phiên bản VERSION khi cập nhật file để máy người dùng nạp bản mới.
const VERSION='ssm-v9';
const CORE=['./','index.html','style.css','app.js','qrlib.js','manifest.webmanifest','hinhnen.jpg','logo-truong.jpg','so-do-2026-2027.jpg','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  // Dữ liệu công bố và cấu hình quản trị: ưu tiên bản mới từ mạng
  if(/(du-lieu|admin-config)\.js/.test(r.url)){
    const key=r.url.split('?')[0];
    e.respondWith(fetch(r).then(res=>{if(res.ok)caches.open(VERSION).then(c=>c.put(key,res.clone()));return res;}).catch(()=>caches.match(key)));
    return;
  }
  // File còn lại: dùng bản đã lưu ngay, đồng thời tải bản mới ở nền
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
    const net=fetch(r).then(res=>{if(res.ok)caches.open(VERSION).then(c=>c.put(r,res.clone()));return res;}).catch(()=>hit);
    return hit||net;
  }));
});
