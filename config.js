/* الإعدادات: هذا الملف الوحيد اللي بتعدّله */
var CONFIG = {
  // رقم المندوب (اتصال وواتساب). رقم مؤقت حتى نهاية شفت الأحد 3/1/2027 (4 فجر الاثنين)، ثم يرجع الرقم الأساسي وحده
  driver: new Date().getTime() < Date.UTC(2027, 0, 4, 1) ? "0781512408" : "0790802764",
  price: 1,     // أجرة التوصيل بالدينار (مكان واحد)
  extra: 0.5,   // زيادة على كل مكان إضافي في الطلب نفسه
  sheet: "https://script.google.com/macros/s/AKfycbyFHYfWFPZe8wW0igiLy9ygDmlnuPUMFITTGbDWzO8U-nnnByub4dcVbdIr__pW431sIg/exec"     // رابط Google Apps Script اللي بينتهي بـ /exec
};
