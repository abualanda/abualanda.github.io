/* تنبيهات لوحة الطلبات فقط. لا يخزن شيئاً ولا يعترض أي صفحة */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("push", function (e) {
  e.waitUntil(self.registration.showNotification("لديك طلب جديد", {
    body: "اضغط لفتح الطلب.", icon: "icon-192.png", badge: "icon-192.png", lang: "ar", dir: "rtl",
    tag: "order", renotify: true, requireInteraction: true, vibrate: [400, 150, 400, 150, 400]
  }).then(function () { return self.clients.matchAll({ type: "window", includeUncontrolled: true }); }).then(function (a) { for (var i = 0; i < a.length; i++) a[i].postMessage("order"); }));
});
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (a) {
    for (var i = 0; i < a.length; i++) if (a[i].url.indexOf("talabat.html") > 0) return a[i].focus();
    return self.clients.openWindow("talabat.html");
  }));
});
