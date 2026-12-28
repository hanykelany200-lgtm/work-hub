/* ===========================================================
   ورك هاب — الواجهة
   البيانات في data.js
   =========================================================== */

const LINKS = {
  guide: "https://drive.google.com/file/d/1_PbfI1ZhkW-b8a1QvYBqNGXXL8R3GCBo/view?usp=drivesdk",
  channel: "https://www.youtube.com/@bytetech_solutions",
  cashier: "https://bytetechsuite.com/cashier-system.html",
  cafeflow: "https://bytetechsuite.com/projects/cafeflow.html",
  clinics: "https://bytetechsuite.com/clinic-system.html",
  menu: "https://bytetechsuite.com/digital-menu.html"
};

/* ---------- العملاء ---------- */
const CLIENTS = [
  {
    name: "سيتي هوم",
    person: "كريم نعيم",
    activity: "أجهزة كهربائية وأدوات منزلية",
    area: "شبرا الخيمة",
    systems: ["بايت بوس", "متجر إلكتروني"],
    phone: "01001983513",
    site: "https://cityhomee.com",
    note: "أكبر عملاء الأجهزة. المتجر شغال أونلاين، ونظام الكاشير بايت بوس عند كريم.",
    msg: "أهلا كريم، عامل إيه؟ عايز أتطمن على النظام وعلى المتجر، ولو محتاج أي حاجة أنا موجود."
  },
  {
    name: "حبيب كافيه",
    person: "",
    activity: "كافيه",
    area: "",
    systems: ["كافيه فلو"],
    phone: "",
    site: "https://habib-cafe.com",
    note: "الكافيه شغال على كافيه فلو، والعميل بيطلب من المنيو أونلاين.",
    msg: "أهلا بحضرتك، أنا هاني من بايت تك. عايز أتطمن على النظام في الكافيه ولو محتاج أي تعديل أو إضافة أنا موجود."
  },
  {
    name: "أكوا برافو",
    person: "",
    activity: "فلاتر ومحطات تحلية مياه",
    area: "",
    systems: ["متجر إلكتروني"],
    phone: "01030262987",
    site: "https://aqua-bravoo.com",
    note: "متجر إلكتروني كامل بمنتجات وطلبات، فلاتر وقطع غيار ومحطات تحلية.",
    msg: "أهلا بحضرتك، أنا هاني من بايت تك. عايز أتطمن على المتجر والطلبات، ولو فيه أي تعديل محتاجه أنا موجود."
  },
  {
    name: "كابيتال كلينكس",
    person: "",
    activity: "عيادات",
    area: "",
    systems: ["نظام إدارة العيادات"],
    phone: "",
    site: LINKS.clinics,
    note: "نظام إدارة عيادات شغال على بيانات حقيقية: حجز، ملفات مرضى، مدفوعات، تسويات أطباء.",
    msg: "أهلا بحضرتك، أنا هاني من بايت تك. عايز أتطمن على نظام العيادة ولو محتاج أي حاجة أنا موجود."
  }
];

/* ---------- الأنظمة ---------- */
const SYSTEMS = [
  {
    name: "بايت بوس",
    tag: "كاشير ومخزون",
    desc: "بيع بالباركود أو بالبحث، مخزون بيتخصم لوحده وتنبيه قبل النواقص وأوامر شراء مقترحة لكل مورد. خزينة ومصروفات وآجل وتقارير أرباح، من غير اشتراك شهري.",
    points: ["أوامر شراء مقترحة", "خزينة وآجل", "١٨ تقرير", "بدون اشتراك"],
    url: LINKS.cashier,
    guide: LINKS.guide
  },
  {
    name: "كافيه فلو",
    tag: "كافيهات ومطاعم",
    desc: "كاشير وشاشة مطبخ ومنيو QR، والعميل بيطلب من تطبيق على موبايله. نقاط وعجلة حظ مع كل طلب، والمالك متابع كل حاجة من موبايله.",
    points: ["منيو QR", "تطبيق للعميل", "نقاط وعجلة حظ", "تقارير للمالك"],
    url: LINKS.cafeflow,
    guide: ""
  },
  {
    name: "نظام إدارة العيادات",
    tag: "عيادات",
    desc: "حجز وقوائم انتظار وملفات مرضى ومدفوعات وتسويات أطباء وتقرير يومي. إدارة بس، من غير ملف طبي.",
    points: ["حجز وطابور", "ملف المريض", "تسويات الأطباء", "تقرير يومي"],
    url: LINKS.clinics,
    guide: ""
  },
  {
    name: "الديجيتال مينيو",
    tag: "منيو إلكتروني",
    desc: "منيو برابط ورمز QR، العميل يفتحه من موبايله ويختار ويبعت طلبه على واتساب. بديل المنيو الورقي.",
    points: ["رابط وQR", "طلب على واتساب", "بدون تطبيق"],
    url: LINKS.menu,
    guide: ""
  }
];

/* ---------- الرسايل الجاهزة ---------- */
const POSTS = [
  {
    title: "بوست ١ — فلوس المحل والمكسب",
    body: `فلوس المحل بتدخل وتخرج طول اليوم… وفي الآخر مش عارف مكسبك كام؟

المشكلة مش في البيع. المشكلة إن الفلوس متفرقة: كاش في الدرج، ومحفظة على الموبايل، وإنستاباي، وآجل عند عملاء، ومصروفات على ورق.

نظام Byte POS بيلم كل ده في مكان واحد:
- رصيد الخزنة بالكاش والمحفظة والإنستاباي، وكل حركة داخلة أو خارجة متسجلة ومعاها الرصيد بعدها.
- المصروفات بتتسجل بنوعها ومصدر دفعها، فبتتخصم من الخزينة ومن الربح على طول.
- حسابات الآجل باينة: مين عليه كام، وتحصيل الدفعات بيتسجل في الخزنة.
- وفي الآخر صافي ربح اليوم بعد التكلفة والمصروفات، وربحية كل صنف لوحده — تعرف مين بيجيب مكسب ومين بيدور على الفاضي.

مفيش اشتراك شهري.

دليل النظام كامل (PDF):
https://drive.google.com/file/d/1_PbfI1ZhkW-b8a1QvYBqNGXXL8R3GCBo/view?usp=drivesdk

شرح كل موديول على يوتيوب:
https://www.youtube.com/@bytetech_solutions

تحب تشوفه شغال على بيانات محل شبه محلك؟ الديمو مجاني — واتساب: 01221578045`
  },
  {
    title: "بوست ٢ — المخزون والنواقص",
    body: `الصنف بيخلص وانت آخر واحد يعرف… وبتعرف لما العميل يقولك «مش موجود»؟

نظام Byte POS بيقولك قبلك:
- حد أدنى لكل صنف، وإشعار لما يوصل له.
- تقرير المخزون المنخفض بيوريك الأصناف اللي قربت تخلص وتكلفة إعادة الطلب.
- أوامر شراء مقترحة مجمّعة حسب المورد، بالكمية المطلوبة لكل صنف — تطلب مرة واحدة لكل مورد بدل ما تلف على الرفوف.
- الجرد الفعلي بيقارن رصيد السيستم بالعدّ الحقيقي، والتسويات بتتسجل.
- وتقرير الأصناف الراكدة بيوريك البضاعة اللي واقفة على الرف من غير حركة — فلوس نايمة تقدر تحركها.

مفيش اشتراك شهري.

دليل النظام كامل (PDF):
https://drive.google.com/file/d/1_PbfI1ZhkW-b8a1QvYBqNGXXL8R3GCBo/view?usp=drivesdk

شرح كل موديول على يوتيوب:
https://www.youtube.com/@bytetech_solutions

عايز ديمو مجاني على أصناف محلك؟ واتساب: 01221578045`
  },
  {
    title: "بوست ٣ — عرض مباشر",
    body: `لو عندك محل ولسه بتسجل البيع في دفتر أو شيت إكسل، البيع مش مشكلتك… اللي بعد البيع هو المشكلة.

نظام Byte POS — كاشير ومخزون عربي، من غير اشتراك شهري:
- بيع بالباركود أو بالبحث بالاسم أو الكود، ودفع كاش أو محفظة أو إنستاباي أو آجل.
- فواتير معلقة، ومرتجعات من الفاتورة نفسها.
- مخزون بحد أدنى وإشعار، وأوامر شراء مقترحة لكل مورد، وجرد فعلي.
- خزينة بالكاش والمحفظة والإنستاباي، ومصروفات، وتحويل بين الحسابات.
- آجل للعملاء والموردين بكشف حساب لكل طرف.
- 18 تقرير مبيعات ومخزون وأرباح، مع تصدير Excel.
- صلاحيات لكل مستخدم وسجل بكل عملية باسم اللي عملها.

دليل النظام كامل (PDF):
https://drive.google.com/file/d/1_PbfI1ZhkW-b8a1QvYBqNGXXL8R3GCBo/view?usp=drivesdk

شرح كل موديول على يوتيوب:
https://www.youtube.com/@bytetech_solutions

الديمو مجاني — واتساب: 01221578045`
  }
];

const REPLIES = [
  {
    title: "رد — حد سأل عن السعر",
    body: `السعر بيتحدد حسب نشاطك وعدد الأصناف وطريقة الشغل عندك، ومفيش اشتراك شهري. ابعتلي نوع المحل وعدد الأصناف تقريبًا وأنا أقولك الرقم على طول. ولو تحب تشوف النظام قبل أي كلام، أعملك ديمو مجاني على بيانات محل شبه محلك.`
  },
  {
    title: "رد — حد قال عندي سيستم",
    body: `لو شغال ومرتاح له خلّيه. بس جرّب تسأله ٣ حاجات: مكسب كل صنف كام؟ والأصناف اللي قربت تخلص وكمية الطلب لكل مورد؟ ومين عليه فلوس في الآجل؟ لو مش لاقي الإجابات دي بسرعة، خد ديمو ١٠ دقايق وشوف الفرق بنفسك.`
  },
  {
    title: "رد — حد قال ابعتلي تفاصيل",
    body: `دي صفحة النظام بشاشات حقيقية:
https://bytetechsuite.com/cashier-system.html
والدليل الكامل PDF:
https://drive.google.com/file/d/1_PbfI1ZhkW-b8a1QvYBqNGXXL8R3GCBo/view?usp=drivesdk
وشرح كل موديول على يوتيوب:
https://www.youtube.com/@bytetech_solutions
لو عايز الشرح على نشاطك انت، ابعتلي رقمك وأنا أظبطلك ديمو.`
  },
  {
    title: "رد — حد سأل عن الفروع أو الأجهزة",
    body: `الشغل بيبقى بمستخدمين، وكل مستخدم له صلاحياته (مستخدم ← مجموعة ← دور)، وكل عملية مسجلة باسمه ووقتها. الفروع والمخازن بتتسجل كبيانات على الصنف، لكن تحويل مخزون بين فرع وفرع مش موجود في النسخة الحالية. قوللي عندك كام فرع وكام كاشير وأنا أوضحلك الترتيب المناسب قبل أي دفع.`
  }
];

/* ---------- رسايل الواتساب حسب النظام ---------- */
const PITCH = {
  "أجهزة": `أهلا بحضرتك، عندنا نظام كاشير ومخزون شغال في محلات فعلية:
• بيع بالباركود، والدفع كاش أو محفظة أو إنستاباي أو آجل
• المخزون بيتخصم لوحده، وتنبيه قبل النواقص، وأمر شراء مقترح لكل مورد
• فواتير معلقة ومرتجعات، وخزينة ومصروفات، وحسابات العملاء والموردين
• 18 تقرير مبيعات وأرباح وربحية كل صنف، وحساب الشركاء، وصلاحيات لكل مستخدم، ومن غير اشتراك شهري
دليل النظام: https://drive.google.com/file/d/1_PbfI1ZhkW-b8a1QvYBqNGXXL8R3GCBo/view?usp=drivesdk
قناتنا: https://www.youtube.com/@bytetech_solutions
تحب أعملك ديمو مجاني على أصناف من عندك؟ واتساب: 01221578045`,
  "سوبر ماركت": `أهلا بحضرتك، عندنا نظام كاشير ومخزون شغال في محلات فعلية:
• بيع سريع بالباركود على آلاف الأصناف، والدفع كاش أو محفظة أو إنستاباي أو آجل
• المخزون بيتخصم مع كل بيعة، وتنبيه قبل النواقص، وأمر شراء مقترح لكل مورد
• فواتير معلقة ومرتجعات، وتقارير أرباح وربحية كل صنف، وحسابات الموردين بالآجل
• صلاحيات لكل كاشير، ومن غير اشتراك شهري
دليل النظام: https://drive.google.com/file/d/1_PbfI1ZhkW-b8a1QvYBqNGXXL8R3GCBo/view?usp=drivesdk
قناتنا: https://www.youtube.com/@bytetech_solutions
تحب أعملك ديمو مجاني؟ واتساب: 01221578045`,
  "قطع غيار": `أهلا بحضرتك، عندنا نظام كاشير ومخزون معمول لمحل عنده أكتر من 30 ألف صنف وقطعة غيار:
• بحث سريع عن الصنف وبيعه بالباركود، والدفع كاش أو محفظة أو إنستاباي أو آجل
• تنبيه النواقص وأمر شراء مقترح لكل مورد، ومرتجعات للمورد وللعميل
• ربحية كل صنف، وخزينة ومصروفات، وحسابات العملاء والموردين بالآجل
• صلاحيات لكل مستخدم، ومن غير اشتراك شهري
دليل النظام: https://drive.google.com/file/d/1_PbfI1ZhkW-b8a1QvYBqNGXXL8R3GCBo/view?usp=drivesdk
قناتنا: https://www.youtube.com/@bytetech_solutions
تحب أعملك ديمو مجاني على أصناف من عندك؟ واتساب: 01221578045`,
  "كافيه فلو": `أهلا بحضرتك، إحنا بنعمل كافيه فلو وشغال في كافيهات فعلًا:
• كاشير وشاشة مطبخ ومنيو QR، والعميل بيطلب من تطبيق على موبايله ويدفع
• إشعار للكاشير أول ما الدفع يتم، وإشعار للعميل لما الطلب يبقى جاهز يستلمه على طول
• نقاط على كل طلب تتستبدل بخصم، وعجلة حظ
• رسائل SMS للعميل، ورسالة عيد ميلاد
• المالك متابع المبيعات والأرباح من موبايله، والنظام شغال أونلاين وأوفلاين
صفحة النظام: https://bytetechsuite.com/projects/cafeflow.html
تحب أعملك ديمو سريع؟ واتساب: 01221578045`,
  "العيادات": `أهلا بحضرتك، عندنا نظام إدارة عيادات شغال في عيادات فعلية:
• حجز وقوائم انتظار وملفات مرضى
• مدفوعات ومتبقي، وتسوية نسبة كل دكتور على كل خدمة
• إيراد ومصاريف وخزينة وصافي في تقرير يومي
• رسالة SMS تلقائية لما المريض يحجز، ورسالة لكل المرضى لو دكتور أجاز
• مجموعة عيادات أو عيادة واحدة، وصلاحيات لكل موظف
إدارة بس، من غير ملف طبي.
صفحة النظام: https://bytetechsuite.com/clinic-system.html
تحب أعملك ديمو سريع؟ واتساب: 01221578045`,
  "الديجيتال مينيو": `أهلا بحضرتك، عندنا منيو إلكتروني برابط ورمز QR:
• العميل يفتحه من موبايله من غير تطبيق، ويختار ويبعت طلبه على واتساب
• الأصناف والأسعار تتحدث في أي وقت
• بديل المنيو الورقي، وبنظبطه على منيو مطعمك انت
صفحة النظام: https://bytetechsuite.com/digital-menu.html
تحب أعملك ديمو على منيو مطعمك؟ واتساب: 01221578045`
};

/* ===========================================================
   أدوات
   =========================================================== */
const AR_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
const ar = (n) => String(n).replace(/[0-9]/g, (d) => AR_DIGITS[+d]);

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function waLink(phone, text) {
  const digits = String(phone).replace(/[^0-9]/g, "");
  const intl = digits.startsWith("0") ? "20" + digits.slice(1) : digits;
  return "https://wa.me/" + intl + "?text=" + encodeURIComponent(text);
}

const ICONS = {
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.39c1.45.79 3.08 1.2 4.74 1.2 5.46 0 9.9-4.44 9.9-9.9S17.5 2 12.04 2Zm0 18.02c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.13 8.13 0 0 1-1.25-4.36c0-4.49 3.65-8.14 8.14-8.14s8.14 3.65 8.14 8.14-3.65 8.22-8.04 8.22Zm4.47-6.1c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.81-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.52.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z"/></svg>',
  site: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18"/></svg>',
  pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>',
  yt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v6h3v-6h3l1-3h-4v-2c0-.6.4-1 1-1Z"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13A4 4 0 0 1 16 11"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8v8a2 2 0 0 1-1 1.73l-7 4a2 2 0 0 1-2 0l-7-4A2 2 0 0 1 3 16V8a2 2 0 0 1 1-1.73l7-4a2 2 0 0 1 2 0l7 4A2 2 0 0 1 21 8Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>'
};

/* ===========================================================
   الأقسام
   =========================================================== */
const TABS = [
  { id: "clients", label: "العملاء", icon: "users" },
  { id: "systems", label: "الأنظمة", icon: "box" },
  { id: "prospects", label: "المتوقعون", icon: "pin" },
  { id: "messages", label: "الرسايل", icon: "chat" },
  { id: "appliances", label: "الأجهزة", icon: "home" }
];

/* ---------- العملاء ---------- */
function viewClients() {
  const cards = CLIENTS.map((c) => {
    const initial = c.name.trim().charAt(0);
    const wa = c.phone
      ? `<a class="btn wa" href="${waLink(c.phone, c.msg)}" target="_blank" rel="noopener">${ICONS.wa}<span>واتساب</span></a>`
      : `<span class="missing">الرقم مش متسجل عندي</span>`;
    const meta = [c.activity, c.area, c.person].filter(Boolean).join(" · ");
    return `
      <article class="card client">
        <div class="row">
          <div class="ava">${esc(initial)}</div>
          <div class="grow">
            <h3>${esc(c.name)}</h3>
            <p class="sub">${esc(meta)}</p>
          </div>
        </div>
        <div class="chips">${c.systems.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>
        <p class="note">${esc(c.note)}</p>
        <div class="actions">
          ${wa}
          <a class="btn ghost" href="${c.site}" target="_blank" rel="noopener">${ICONS.site}<span>الموقع</span></a>
        </div>
      </article>`;
  }).join("");

  return `
    <section>
      <div class="sec-head">
        <h2>العملاء</h2>
        <p>${ar(CLIENTS.length)} عملاء. كل كارت فيه نشاطه وأنظمته وزر واتساب برسالة جاهزة.</p>
      </div>
      <div class="stack">${cards}</div>
    </section>`;
}

/* ---------- الأنظمة ---------- */
function viewSystems() {
  const cards = SYSTEMS.map((s) => {
    const guide = s.guide
      ? `<a class="btn ghost" href="${s.guide}" target="_blank" rel="noopener">${ICONS.pdf}<span>الدليل</span></a>`
      : "";
    return `
      <article class="card sys">
        <div class="row">
          <div class="grow">
            <h3>${esc(s.name)}</h3>
            <p class="sub">${esc(s.tag)}</p>
          </div>
        </div>
        <p class="sys-desc">${esc(s.desc)}</p>
        <div class="chips">${s.points.map((p) => `<span class="chip grey">${esc(p)}</span>`).join("")}</div>
        <div class="actions">
          <a class="btn dark" href="${s.url}" target="_blank" rel="noopener">${ICONS.site}<span>صفحة النظام</span></a>
          ${guide}
          <a class="btn ghost" href="${LINKS.channel}" target="_blank" rel="noopener">${ICONS.yt}<span>القناة</span></a>
        </div>
      </article>`;
  }).join("");

  return `
    <section>
      <div class="sec-head">
        <h2>الأنظمة</h2>
        <p>${ar(SYSTEMS.length)} أنظمة. صفحة كل نظام وشروحه ودليل بايت بوس.</p>
      </div>
      <div class="stack">${cards}</div>
    </section>`;
}

/* ---------- المتوقعون ---------- */
const GROUPS = [
  { id: "pos", label: "بايت بوس", pitch: "", list: () => POS_PROSPECTS },
  { id: "cafe", label: "كافيه فلو", pitch: "كافيه فلو", list: () => CAFE_PROSPECTS },
  { id: "clinic", label: "العيادات", pitch: "العيادات", list: () => CLINIC_PROSPECTS },
  { id: "menu", label: "الديجيتال مينيو", pitch: "الديجيتال مينيو", list: () => MENU_PROSPECTS }
];

let prospectGroup = "pos";
let prospectQuery = "";

function pitchFor(item) {
  if (item.pitch) return PITCH[item.pitch];
  return PITCH[item.t] || PITCH["أجهزة"];
}

function prospectCards() {
  const group = GROUPS.find((g) => g.id === prospectGroup) || GROUPS[0];
  const list = group.list().filter((x) => {
    const q = prospectQuery.trim();
    if (!q) return true;
    return x.n.includes(q) || x.a.includes(q) || x.p.includes(q) || x.t.includes(q);
  });
  if (!list.length) return `<p class="empty">مفيش حد مطابق للبحث.</p>`;

  return list.map((x, i) => {
    const links = [];
    if (x.fb) links.push(`<a class="btn ghost small" href="${x.fb}" target="_blank" rel="noopener">${ICONS.fb}<span>فيسبوك</span></a>`);
    if (x.site) links.push(`<a class="btn ghost small" href="${x.site}" target="_blank" rel="noopener">${ICONS.site}<span>الموقع</span></a>`);
    const meta = [x.t, x.a, x.ad].filter(Boolean).join(" · ");
    return `
      <article class="card lead">
        <div class="lead-top">
          <div class="grow">
            <h3>${ar(i + 1)}. ${esc(x.n)}</h3>
            <p class="sub">${esc(meta)}</p>
          </div>
        </div>
        <div class="actions">
          <a class="btn wa small" href="${waLink(x.p, pitchFor({ ...x, pitch: group.pitch }))}" target="_blank" rel="noopener">${ICONS.wa}<span>واتساب</span></a>
          <span class="phone">${esc(x.p)}</span>
          ${links.join("")}
        </div>
        <p class="src">المصدر: ${esc(x.src)}</p>
      </article>`;
  }).join("");
}

function viewProspects() {
  const chips = GROUPS.map((g) =>
    `<button type="button" class="${g.id === prospectGroup ? "on" : ""}" data-group="${g.id}">${g.label} · ${ar(g.list().length)}</button>`
  ).join("");
  const total = GROUPS.reduce((s, g) => s + g.list().length, 0);
  return `
    <section>
      <div class="sec-head">
        <h2>العملاء المتوقعون</h2>
        <p>${ar(total)} عميل متوقع مقسّمين على الأنظمة. زر واتساب بيفتح برسالة النظام المناسبة.</p>
      </div>
      <div class="search">
        <input id="prospect-search" type="search" placeholder="ابحث بالاسم أو المنطقة أو الرقم" value="${esc(prospectQuery)}" aria-label="بحث في المتوقعين">
        <div class="filters">${chips}</div>
      </div>
      <div class="stack" id="prospect-list">${prospectCards()}</div>
    </section>`;
}

/* ---------- الرسايل ---------- */
function msgCard(item, idx, kind) {
  return `
    <article class="card msg">
      <h3>${esc(item.title)}</h3>
      <div class="msg-body closed" id="body-${kind}-${idx}">${esc(item.body)}</div>
      <div class="msg-tools">
        <button class="btn dark" type="button" data-copy="${kind}-${idx}">${ICONS.copy}<span>انسخ</span></button>
        <button class="btn ghost" type="button" data-toggle="body-${kind}-${idx}">عرض الكل</button>
      </div>
    </article>`;
}

function viewMessages() {
  const posts = POSTS.map((p, i) => msgCard(p, i, "post")).join("");
  const replies = REPLIES.map((r, i) => msgCard(r, i, "reply")).join("");
  return `
    <section>
      <div class="sec-head">
        <h2>الرسايل الجاهزة</h2>
        <p>${ar(POSTS.length)} بوستات للنشر و${ar(REPLIES.length)} ردود على اللي يسأل. اضغط «انسخ» وارفعها زي ما هي.</p>
      </div>
      <div class="stack">${posts}</div>
    </section>
    <section style="margin-top:22px">
      <div class="sec-head">
        <h2>الردود</h2>
        <p>رد سريع على أربع حالات بتتكرر.</p>
      </div>
      <div class="stack">${replies}</div>
    </section>`;
}

/* ---------- الأجهزة ---------- */
function viewAppliances() {
  const cards = APPLIANCES.map((s) => {
    const link = s.link
      ? `<a class="btn ghost small" href="${s.link}" target="_blank" rel="noopener">${ICONS.site}<span>الصفحة</span></a>`
      : `<span class="badge warn">مفيش لينك متأكد</span>`;
    return `
      <article class="card lead">
        <div class="lead-top">
          <div class="grow">
            <h3>${esc(s.n)}</h3>
            <p class="sub">${esc(s.a)} · ${esc(s.ad)}</p>
          </div>
        </div>
        <div class="actions">
          <a class="btn wa small" href="${waLink(s.p, PITCH["أجهزة"])}" target="_blank" rel="noopener">${ICONS.wa}<span>واتساب</span></a>
          <span class="phone">${esc(s.p)}</span>
          ${link}
        </div>
        <p class="src">المصدر: شيت ٢٨ ديسمبر</p>
      </article>`;
  }).join("");

  return `
    <section>
      <div class="sec-head">
        <h2>أجهزة وأدوات منزلية</h2>
        <p>${ar(APPLIANCES.length)} محلات أجهزة من الدفعة الأولى. اللي مالوش صفحة متأكدة معلّم عليه.</p>
      </div>
      <div class="stack">${cards}</div>
    </section>`;
}

/* ===========================================================
   التشغيل
   =========================================================== */
const VIEWS = {
  clients: viewClients,
  systems: viewSystems,
  prospects: viewProspects,
  messages: viewMessages,
  appliances: viewAppliances
};

function currentTab() {
  const id = (location.hash || "#clients").replace("#", "");
  return VIEWS[id] ? id : "clients";
}

function renderTabs() {
  const active = currentTab();
  document.getElementById("tabs").innerHTML = TABS.map((t) => `
    <a href="#${t.id}" class="${t.id === active ? "on" : ""}" aria-current="${t.id === active ? "page" : "false"}">
      ${ICONS[t.icon]}<span class="lbl">${t.label}</span>
    </a>`).join("");
}

function renderCounts() {
  const total = POS_PROSPECTS.length + CAFE_PROSPECTS.length + CLINIC_PROSPECTS.length + MENU_PROSPECTS.length;
  document.getElementById("counts").innerHTML = `
    <span>${ar(CLIENTS.length)} عملاء</span>
    <span>${ar(SYSTEMS.length)} أنظمة</span>
    <span>${ar(total)} عميل متوقع</span>
    <span>${ar(POSTS.length + REPLIES.length)} رسالة جاهزة</span>`;
}

function render() {
  const tab = currentTab();
  document.getElementById("app").innerHTML = VIEWS[tab]();
  renderTabs();
  window.scrollTo(0, 0);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
}

function findMessage(key) {
  const [kind, idx] = key.split("-");
  const arr = kind === "post" ? POSTS : REPLIES;
  return arr[Number(idx)];
}

document.addEventListener("click", async (e) => {
  const copyBtn = e.target.closest("[data-copy]");
  if (copyBtn) {
    const item = findMessage(copyBtn.dataset.copy);
    if (!item) return;
    const ok = await copyText(item.body);
    const label = copyBtn.querySelector("span");
    copyBtn.classList.toggle("copied", ok);
    label.textContent = ok ? "اتنسخت" : "انسخ يدوي";
    setTimeout(() => { copyBtn.classList.remove("copied"); label.textContent = "انسخ"; }, 1800);
    return;
  }

  const toggle = e.target.closest("[data-toggle]");
  if (toggle) {
    const el = document.getElementById(toggle.dataset.toggle);
    if (!el) return;
    el.classList.toggle("closed");
    el.classList.toggle("open");
    toggle.textContent = el.classList.contains("open") ? "اقفل" : "عرض الكل";
    return;
  }

  const group = e.target.closest("[data-group]");
  if (group) {
    prospectGroup = group.dataset.group;
    const list = document.getElementById("prospect-list");
    if (list) list.innerHTML = prospectCards();
    document.querySelectorAll("[data-group]").forEach((b) => b.classList.toggle("on", b.dataset.group === prospectGroup));
    return;
  }
});

document.addEventListener("input", (e) => {
  if (!e.target) return;
  if (e.target.id === "prospect-search") {
    prospectQuery = e.target.value;
    const list = document.getElementById("prospect-list");
    if (list) list.innerHTML = prospectCards();
  }
});

window.addEventListener("hashchange", render);
renderCounts();
render();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
