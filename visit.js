/* عدّاد الزيارات: إلى أي خطوة وصل الزائر وعلى ماذا ضغط. لا يقرأ الاسم ولا الهاتف ولا العنوان ولا نص الطلب.
   يحفظ اسم المحل الذي كتبه الزائر إن لم يكن في قائمتنا («محل جديد: ...»)، لنعرف أي محل نضيف.
   ملف منفصل عمداً: أي خلل فيه لا يؤثر على الطلب */
(function () {
  try {
    var cfg = typeof CONFIG === "object" ? CONFIG : {}, ua = navigator.userAgent;
    if (!cfg.sheet || !navigator.sendBeacon || navigator.webdriver && !window.AA_TEST || /[?&]x=1/.test(location.search)) return;
    if (localStorage.getItem("aa_key")) return; // جهاز المندوب أو صاحب اللوحة
    function $(id) { return document.getElementById(id); }
    function on(id) { var e = $(id); return !!e && !/\bhide\b/.test(e.className); }
    function rnd() { return new Date().getTime().toString(36) + Math.random().toString(36).slice(2, 10); }
    function src() {
      if (/Instagram/.test(ua)) return "إنستغرام";
      if (/FBAN|FBAV|FB_IAB/.test(ua)) return "فيسبوك";
      var r = document.referrer.split("/")[2] || "";
      if (/instagram/.test(r)) return "إنستغرام";
      if (/facebook|fb\.|messenger/.test(r)) return "فيسبوك";
      if (/google/.test(r)) return "جوجل";
      if (/whatsapp|wa\.me/.test(r)) return "واتساب";
      if (/[?&]fbclid=/.test(location.search)) return "فيسبوك";
      return "رابط مباشر أو واتساب";
    }
    var s = null, vid = localStorage.getItem("aa_v"), nw = vid ? 0 : 1;
    try { s = JSON.parse(sessionStorage.getItem("aa_s") || "null"); } catch (e) {}
    if (!vid) { vid = rnd(); localStorage.setItem("aa_v", vid); }
    if (!s || new Date().getTime() - s.t > 36e5) s = { id: rnd(), v: vid, src: src(), dev: /iPhone|iPad|iPod/.test(ua) ? "آيفون" : /Android/.test(ua) ? "أندرويد" : "كمبيوتر", nw: nw, st: 1, sec: 0, call: 0, last: "", cl: {}, k: on("done") ? 1 : 0 };

    var since = document.hidden ? 0 : new Date().getTime(), dirty = true, timer = 0;
    function clock() { var n = new Date().getTime(); if (since) s.sec += (n - since) / 1000; since = document.hidden ? 0 : n; s.t = n; }
    function send() {
      clearTimeout(timer); timer = 0; clock();
      if (!dirty) return;
      dirty = false;
      try { sessionStorage.setItem("aa_s", JSON.stringify(s)); } catch (e) {}
      navigator.sendBeacon(cfg.sheet, JSON.stringify({ a: "visit", id: s.id, v: s.v, src: s.src, dev: s.dev, nw: s.nw, st: s.st, sec: Math.round(s.sec), call: s.call, last: s.last, cl: s.cl, k: s.k }));
    }
    function later() { dirty = true; if (!timer) timer = setTimeout(send, 6000); }
    function note(label, quiet) { if (!quiet) s.last = label; if (s.cl[label] || Object.keys(s.cl).length < 25) s.cl[label] = (s.cl[label] || 0) + 1; later(); }

    /* محل كتبه الزائر وليس في القائمة */
    var typed = {};
    function plain(t) { return t.replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").toLowerCase(); }
    function known(n) {
      var i, k; n = plain(n);
      if (/^اقرب /.test(n)) return true;
      for (i = 0; i < SHOPS.length; i++) for (k = 2; k < 5; k += 2) if (SHOPS[i][k]) for (var j = 0; j < SHOPS[i][k].length; j++) if (plain(SHOPS[i][k][j]) === n) return true;
      return false;
    }
    function shop() {
      var e = document.querySelector("#places .place"), n = e ? txt(e) : "";
      if (!n || typed[n] || typeof SHOPS === "undefined") return;
      typed[n] = 1;
      if (!known(n) && !/[0-9\u0660-\u0669]{6,}/.test(n)) { s.cl["محل جديد: " + n.slice(0, 34)] = 1; later(); }
    }

    /* إلى أين وصل */
    function stage() {
      var n = 1;
      if (/\bok\b/.test($("c-from").className) || $("bag").children.length) n = 2;
      if (n === 2 && /\bok\b/.test($("c-what").className) || $("bag").children.length) n = 3;
      if (on("s2")) n = 4;
      if (on("s3")) n = 5;
      if (on("done")) n = s.k ? 1 : 6;
      if (n > s.st) { s.st = n; dirty = true; if (n >= 4) send(); else later(); }
    }
    var ERR = { "e-from": "نقص: اسم المحل", "e-what": "نقص: تفاصيل الطلب", "e-addr": "نقص: العنوان", "e-name": "نقص: الاسم", "e-phone": "نقص: رقم هاتف صحيح" };
    var IDS = { find: "زر البحث", more: "إضافة طلب آخر", back: "رجوع", "w-write": "اكتب مكانك", "w-map": "اختره على الخريطة", "m-cur": "موقعي الحالي", "m-oth": "موقع آخر", again: "افتح واتساب", "new": "طلب جديد", book: "احجز طلبك", unbook: "إلغاء الحجز", phonechg: "تغيير الهاتف", cancel: "إلغاء طلب إضافي" };
    var FLD = { from: "كتابة اسم المحل", what: "كتابة الطلب", addr: "كتابة العنوان", name: "كتابة الاسم", phone: "كتابة الهاتف" };
    function txt(e) { return (e.textContent || "").replace(/\s+/g, " ").replace(/^ | $/g, "").slice(0, 40); }
    document.addEventListener("click", function (ev) {
      try {
        var e = ev.target, b = null, p;
        while (e && e !== document) { if (/^(BUTTON|A)$/.test(e.tagName)) { b = e; break; } e = e.parentNode; }
        if (!b) return;
        if (b.id === "call1" || b.id === "call2") { s.call = 1; note("اتصال هاتفي"); send(); return; }
        if (b.id === "go") {
          note(on("s3") ? "تأكيد الطلب" : on("s2") ? "متابعة من العنوان" : "متابعة من الطلب");
          shop(); setTimeout(function () { shop(); for (var k in ERR) if (on(k)) note(ERR[k]); stage(); }, 350);
          return;
        }
        if (IDS[b.id]) { note(IDS[b.id]); return; }
        for (p = b.parentNode; p && p !== document; p = p.parentNode) {
          if (p.id === "cats") { note("نوع: " + txt(b)); return; }
          if (p.id === "shops" || p.id === "hits") { note("محل من القائمة"); return; }
          if (p.id === "items") { note("صنف جاهز"); return; }
          if (p.id === "sum") { note("تعديل من الملخص"); return; }
        }
      } catch (x) {}
    }, true);
    var seen = {};
    document.addEventListener("focusin", function (ev) { var l = FLD[ev.target.id]; if (!l) return; s.last = l; if (!seen[l]) { seen[l] = 1; note(l); } });
    var geo = false;
    setInterval(function () { try { stage(); shop(); if (!geo && on("s2") && $("ways") && on("ways")) { geo = true; note("رفض إذن الموقع", true); } if (!geo && on("locmsg") && /لم يُسمح/.test($("locmsg").textContent)) { geo = true; note("رفض إذن الموقع", true); } } catch (x) {} }, 1000);
    document.addEventListener("visibilitychange", function () { if (document.hidden) { stage(); dirty = true; send(); } else since = new Date().getTime(); });
    window.addEventListener("pagehide", function () { dirty = true; send(); });
    setTimeout(send, 1500);
  } catch (e) {}
})();
