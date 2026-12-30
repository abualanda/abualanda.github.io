/* الإعدادات: هذا الملف الوحيد اللي بتعدّله */
var CONFIG = {
  driver: "0790802764",   // رقم واتساب المندوب، مثال "0791234567"
  price: 1,     // أجرة التوصيل بالدينار (مكان واحد)
  extra: 0.5,   // زيادة على كل مكان إضافي في الطلب نفسه
  sheet: "https://script.google.com/macros/s/AKfycbyFHYfWFPZe8wW0igiLy9ygDmlnuPUMFITTGbDWzO8U-nnnByub4dcVbdIr__pW431sIg/exec",     // رابط Google Apps Script اللي بينتهي بـ /exec
  // إيقاف مؤقت: الصفحة تفتح وحدها عند until. احذف السطر لإلغائه
  closed: { until: "2026-12-31T10:00:00+03:00", h: "10 صباحاً" }
};

/* شاشة الإيقاف المؤقت على صفحة الزبون فقط، وتختفي وحدها عند الموعد */
(function () {
  var c = CONFIG.closed, until = c && Date.parse(c.until), n = null, t = 0;
  if (!until || /talabat/.test(location.pathname)) return;
  function now() { return new Date().getTime(); }
  function tick() {
    var done = false; // من أرسل طلبه قبل الإيقاف يبقى يتابع حالته
    try { var o = JSON.parse(localStorage.getItem("aa_sent") || "null"); done = !!(o && o.url && now() - o.t < 72e5); } catch (e) {}
    if (now() < until && !done) {
      if (n || !document.body) return;
      var st = document.createElement("style"); st.appendChild(document.createTextNode(CSS)); document.head.appendChild(st);
      n = document.createElement("div"); n.id = "night"; n.setAttribute("role", "status"); n.innerHTML = HTML;
      var p = n.getElementsByTagName("p")[0], b = document.createElement("b");
      p.appendChild(document.createTextNode("سنبدأ استقبال الطلبات إن شاء الله الساعة")); b.appendChild(document.createTextNode(c.h)); p.appendChild(b);
      document.body.appendChild(n); document.documentElement.style.overflow = "hidden";
    } else if (n) { n.parentNode.removeChild(n); n = null; document.documentElement.style.overflow = ""; }
    if (now() >= until) clearInterval(t);
  }
  var CSS = "#night { position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 2000; background: #1d2b45; color: #fff; text-align: center; overflow: auto; -webkit-overflow-scrolling: touch; } #night > div { max-width: 460px; margin: 0 auto; padding: 14vh 24px 40px; } #night h2 { font-size: 32px; line-height: 1.45; margin: 26px 0 14px; color: #fff; } #night p { font-size: 21px; line-height: 1.7; margin: 0; color: #dbe2ee; } #night b { display: block; color: #ffc629; font-size: 34px; line-height: 1.5; word-wrap: break-word; } #night small { display: block; margin-top: 44px; font-size: 18px; color: #aebbd0; } @media (max-height: 520px) { #night > div { padding-top: 24px; } #night small { margin-top: 20px; } }";
  var HTML = "<div><svg width=\"150\" height=\"130\" viewBox=\"0 0 150 130\" aria-hidden=\"true\"><path d=\"M92 14a48 48 0 1 0 30 78A54 54 0 0 1 92 14z\" fill=\"#ffc629\"/><g fill=\"#fff\"><path d=\"M118 22l3 8 8 3-8 3-3 8-3-8-8-3 8-3z\"/><circle cx=\"136\" cy=\"62\" r=\"3\"/><circle cx=\"16\" cy=\"30\" r=\"3\"/><circle cx=\"106\" cy=\"58\" r=\"2.500\"/><path d=\"M20 92l2 5 5 2-5 2-2 5-2-5-5-2 5-2z\"/></g></svg><h2>تصبحون على خير<br>يا أهالي أبو علندا</h2><p id=\"nightp\"></p><small>توصيل أبو علندا</small></div>";
  tick(); t = setInterval(tick, 15000);
  document.addEventListener("DOMContentLoaded", tick);
})();
