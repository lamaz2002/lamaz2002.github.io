/**
 * All portfolio copy, in Arabic (default) and English.
 * Every fact here comes from Lama's own portfolio document.
 */

export type Lang = "ar" | "en";

const ar = {
  dir: "rtl",
  langName: "العربية",
  switchTo: "English",
  meta: {
    title: "لمى زمزمي — محللة نظم",
    description:
      "بورتفوليو لمى زمزمي، محللة نظم وخريجة تقنية معلومات 2025 من الرياض: تحليل المتطلبات، نمذجة الأنظمة، أبحاث المستخدمين، ومنتجات الذكاء الاصطناعي.",
  },
  nav: [
    { id: "home", label: "البداية" },
    { id: "about", label: "نبذة" },
    { id: "ux-product", label: "UX Research" },
    { id: "projects", label: "مشاريع" },
    { id: "software", label: "برمجيات حديثة" },
    { id: "experience", label: "خبرة" },
    { id: "skills", label: "مهارات" },
    { id: "education", label: "شهادات" },
    { id: "contact", label: "تواصل" },
  ],
  ui: {
    menu: "القائمة",
    close: "إغلاق",
    themeDay: "وضع النهار",
    themeNight: "وضع الليل",
    soundOn: "تشغيل صوت اللعبة",
    soundOff: "إيقاف صوت اللعبة",
    openProject: "افتح الملف",
    viewDetails: "التفاصيل",
    role: "الدور",
    period: "الفترة",
    deliverables: "المخرجات",
    tags: "المهارات المستخدمة",
    copyEmail: "انسخ البريد",
    copied: "تم النسخ",
    backToTop: "للأعلى",
    scroll: "مرّر للأسفل",
    langToggle: "بدّل اللغة",
    skip: "تجاوز إلى المحتوى",
  },
  hero: {
    eyebrow: "لاعبة ١ · محللة نظم",
    name: "لمى زمزمي",
    roleAr: "محللة نظم",
    roleEn: "Systems Analyst",
    lead: "أحوّل ما يحتاجه المستخدم إلى متطلبات يستطيع الفريق بناؤها.",
    sub: "خريجة تقنية معلومات 2025 من الرياض. أعمل على تحليل المتطلبات ونمذجة الأنظمة وأبحاث المستخدمين، مع تركيز على منتجات الذكاء الاصطناعي.",
    ctaProjects: "استكشف المشاريع",
    ctaContact: "تواصل معي",
    stats: [
      { value: "3.70", label: "المعدل من 5" },
      { value: "3", label: "مشاريع" },
      { value: "7", label: "شهادات" },
      { value: "2025", label: "سنة التخرج" },
    ],
    status: "متاحة للعمل والتدريب",
    characterCaption: "شخصيتي في نسخة بكسل",
    customize: "بدّل الستايل",
    styleScarf: "ستايل الحجاب",
    styleHair: "ستايل الشعر",
    tapHint: "اضغط عليّ",
    speech: [
      "أهلًا! أنا لمى. أحلّل الأنظمة وأرسم مخططاتها قبل أن يُكتب أول سطر كود.",
      "المتطلب الغامض هو العدو الأول لأي مشروع.",
      "أفضل لحظة في عملي؟ عندما يقول المستخدم: «بالضبط هذا ما أردته».",
      "أرسم UML كأنها لوحة، وأقرأ مخطط تدفق البيانات كأنه خريطة.",
      "أدرس حاليًا SQL وPower BI… نعم، أنا أستمتع بالجداول.",
    ],
    screenLines: [
      "> تحليل المتطلبات",
      "> رسم UML",
      "> توثيق DFD",
      "> اختبار الرحلة",
    ],
  },
  about: {
    kicker: "الملف الشخصي",
    heading: "نبذة عني",
    sub: "من الفكرة إلى المتطلب، ومن المتطلب إلى نظام يعمل.",
    paragraphs: [
      "بدأت رحلتي في تقنية المعلومات في جامعة الأميرة نورة بنت عبدالرحمن، وتخرّجت في 2025 بمعدل 3.70 من 5. خلال الدراسة اكتشفت أن الجزء الذي يستهويني ليس كتابة الكود، بل السؤال الذي يسبقه: ماذا يحتاج المستخدم فعلًا؟ وكيف تتحول هذه الحاجة إلى متطلب واضح، ونموذج يفهمه الفريق، وقرار يمكن قياسه؟",
      "عملت على ثلاثة مشاريع مختلفة الطباع: نظام ذكاء اصطناعي طبي للكشف عن اعتلال الشبكية السكري، وتطبيق لتتبع الميزانية اسمه FinWise، وأبحاث تجربة مستخدم لتطبيق رعاية صحية منزلية CaringHands. في كل واحد منها كان دوري هو الجسر بين الفكرة والتنفيذ.",
      "وفي تدريبي في الشركة الوطنية لوساطة التأمين، اختبرت الفرق بين المتطلب النظري والنظام الحقيقي: تدقيق منصتين رقميتين، تحليل أخطاء 5xx وإصلاحها، واختبار رحلات المستخدم في الدفع الإلكتروني.",
      "أبحث الآن عن دور محللة نظم تقنية أو تدريب، وأطوّر مهاراتي في SQL وPower BI.",
    ],
    cardTitle: "بطاقة اللاعب",
    cardFields: [
      { label: "الاسم", value: "لمى زمزمي" },
      { label: "الدور", value: "محللة نظم" },
      { label: "المدينة", value: "الرياض، السعودية" },
      { label: "التعليم", value: "بكالوريوس تقنية المعلومات، 2025" },
      { label: "التخصص", value: "تحليل المتطلبات ونمذجة الأنظمة" },
      { label: "الحالة", value: "متاحة للعمل والتدريب" },
      { label: "أدرس الآن", value: "SQL وPower BI" },
      { label: "اللغات", value: "العربية (الأم) · الإنجليزية (مهني)" },
    ],
    quote:
      "أقوى أداة أملكها كلمة واحدة: «لماذا؟» أسألها حتى يصبح المتطلب واضحًا.",
  },
  uxProduct: {
    kicker: "مسار مهني ثانٍ",
    heading: "UX Research | AI Product",
    sub: "أبحث في احتياج المستخدم، وأحوّل الرؤى إلى قرارات منتج أكثر وضوحًا وثقة.",
    role: "UX Researcher | AI Products",
    positioning:
      "مسار يجمع بين أبحاث المستخدم، تقييم التجربة، تصميم المنتج، وفهم مخاطر الذكاء الاصطناعي لبناء تجارب مفيدة وقابلة للتقييم.",
    focus: [
      {
        title: "أبحاث المستخدم والتقييم",
        icon: "cursor",
        description: "أبدأ من المشكلة لا من الحل، وأستخدم البحث لفهم الاحتياج والتحقق من وضوح التجربة.",
        items: ["تصميم الاستبيانات", "اختبار قابلية الاستخدام", "تأطير المشكلة", "مقاييس النجاح"],
      },
      {
        title: "منتجات الذكاء الاصطناعي",
        icon: "sparkle",
        description: "أفكر في الثقة والمصادر والمحتوى المخترع عند تصميم تجربة تعتمد على الذكاء الاصطناعي.",
        items: ["تقييم مخاطر الذكاء الاصطناعي", "ثقة المستخدم", "Product Discovery", "AI-assisted prototyping"],
      },
      {
        title: "تصميم الرحلة والنمذجة",
        icon: "nodes",
        description: "أحوّل الرؤى إلى رحلة واضحة وشاشات يمكن اختبارها وبناؤها.",
        items: ["تصميم رحلة المستخدم", "Figma", "Justinmind", "Flutter Prototyping"],
      },
      {
        title: "تحويل البحث إلى منتج",
        icon: "chart",
        description: "أربط نتائج البحث بالمتطلبات والقرارات ومخرجات النسخة الأولى.",
        items: ["تحليل المتطلبات", "قصص المستخدم", "معايير القبول", "تصميم الهوية"],
      },
    ],
    evidenceTitle: "أدلة من المشاريع",
    evidence: [
      {
        title: "وضوح — Wudooh",
        meta: "مشروع فردي · هاكثون نمكّن · MVP",
        description:
          "حوّلت مشكلة بحث عن وظيفة إلى فرصة منتج: أجريت نقاشات شبه استبيانية مع 5 خريجات، حللت 2–3 إعلانات لكل مسمى، ثم صممت وبنيت MVP عربيًا يقيس الجاهزية ويقترح خطة لسد الفجوات.",
        tags: ["Research", "AI Product", "MVP"],
      },
      {
        title: "CaringHands",
        meta: "UX Research project · مايو 2023",
        description:
          "صممت بحثًا يجمع بين الاستبيان واختبار قابلية الاستخدام، ثم ترجمت ملاحظات الطالبات إلى تحسينات متكررة في Figma وJustinmind بدل الاكتفاء بجمع البيانات.",
        tags: ["Survey", "Usability", "Figma"],
      },
      {
        title: "User Experience with AI Agents",
        meta: "دراسة مستقلة · قيد التنفيذ",
        description:
          "أصمم دراسة استبيان بأسئلة مفتوحة لفهم توقعات المستخدمين وثقتهم وطريقة مراجعتهم لمخرجات وكلاء الذكاء الاصطناعي؛ بهدف تحويل ملاحظات الثقة إلى أسئلة بحث قابلة للقياس.",
        tags: ["AI Agents", "Trust", "Open-ended research"],
      },
    ],
    note:
      "هذا المسار المهني يكمّل خبرتي في تحليل الأنظمة: أفهم المستخدم أولًا، ثم أوثق ما يحتاجه المنتج والفريق.",
    cta: "استكشف مشروع وضوح",
    ctaHref: "#software",
  },
  projects: {
    kicker: "أرشيف المشاريع",
    heading: "مشاريع مختارة",
    sub: "ثلاثة مشاريع، ثلاث طرق مختلفة لفهم المستخدم قبل بناء النظام.",
    openHint: "اضغط على البطاقة لعرض الملف الكامل",
    items: [
      {
        id: "retina",
        index: "01",
        title: "تشخيص واعتلال الشبكية السكري",
        enTitle: "Diabetic Retinopathy Detection and Classification",
        kind: "مشروع التخرج",
        period: "أغسطس 2024 – مارس 2025",
        accent: "coral",
        summary:
          "نظام ذكاء اصطناعي طبي للكشف المبكر عن اعتلال الشبكية السكري وتصنيفه، بُني باستخدام الحوسبة الكمومية بلغة Python.",
        role: "تحليل المتطلبات والنمذجة والتوثيق التقني",
        bullets: [
          "تعريف متطلبات النظام.",
          "إنتاج مخططات UML ومخططات التتابع ومخططات تدفق البيانات (DFD).",
          "المساهمة في البحث والتوثيق التقني والتنفيذ المشترك لنموذج التصنيف.",
        ],
        tags: ["UML", "DFD", "Python", "Quantum Computing", "Medical AI"],
        storiesCta: "",
      },
      {
        id: "finwise",
        index: "02",
        title: "FinWise — تتبع الميزانية",
        enTitle: "FinWise, a budget-tracking app",
        kind: "مشروع جامعي جماعي",
        period: "سبتمبر 2023",
        accent: "teal",
        summary:
          "مشروع جماعي لتصميم تطبيق يتتبع الدخل والمصروفات والميزانيات وأهداف الادخار. عملنا على مراحل أسبوعية وشاركت في كل مرحلة.",
        role: "تحديد النطاق وتوثيق المتطلبات وكتابة قصص المستخدم",
        bullets: [
          "تحديد النطاق والأهداف والجمهور المستهدف مع الفريق، وتوثيق المتطلبات الوظيفية.",
          "المشاركة في إنتاج مخططات UML ومخططات النظام.",
          "المساهمة في توزيع الأدوار والجدول الزمني والميزانية الافتراضية للمشروع.",
          "كتابة 9 قصص مستخدم مع معايير قبول لاحقًا في 2026، للتدرب على تحويل المتطلبات إلى صيغة Agile.",
        ],
        tags: ["User Stories", "Agile", "UML", "Requirements"],
        storiesCta: "اقرأ قصص المستخدم التسع",
      },
      {
        id: "caring",
        index: "03",
        title: "CaringHands — رعاية صحية منزلية",
        enTitle: "CaringHands, home-healthcare app UX research",
        kind: "مشروع أبحاث تجربة مستخدم",
        period: "مايو 2023",
        accent: "lilac",
        summary:
          "أبحاث تجربة مستخدم لتطبيق رعاية صحية منزلية، من تصميم الاستبيان إلى اختبار قابلية الاستخدام وتحسين التصميم.",
        role: "تصميم البحث وإجراء الاختبارات",
        bullets: [
          "تصميم وتنفيذ استبيان لطالبات الجامعة.",
          "إجراء جلسات اختبار قابلية الاستخدام.",
          "تطبيق النتائج على تحسينات تصميم متكررة في Figma وJustinmind.",
        ],
        tags: ["UX Research", "Figma", "Justinmind", "Usability Testing"],
        storiesCta: "",
      },
    ],
  },
  softwareProjects: {
    kicker: "ملف مشروع جديد",
    heading: "مشاريع برمجية حديثة",
    sub: "تجارب أبدأ فيها من المشكلة، ثم أحولها إلى رحلة منتج قابلة للتجربة.",
    aside: "مختبر البناء",
    items: [
      {
        title: "وضوح — Wudooh",
        status: "هاكثون نمكّن للذكاء الاصطناعي",
        description:
          "تطبيق ويب عربي يساعد الخريج الجديد على معرفة جاهزيته لوظيفة محددة، وفهم فجواته المهارية، والحصول على خطة عملية لسدها.",
        tags: ["AI Product", "UX Research", "MVP", "Lovable"],
        accent: "teal",
        icon: "nodes",
        liveUrl: "https://design-role-compass.lovable.app",
        githubUrl: "https://github.com/lamaz2002/Wudooh-final-App",
        liveLabel: "جرّبي التطبيق",
        githubLabel: "عرض GitHub",
        guideUrl: "https://github.com/lamaz2002/wudooh-guide",
        prototypeUrl: "https://github.com/lamaz2002/Wudooh_prototyp",
        guideLabel: "دليل الهوية",
        prototypeLabel: "النموذج الأولي",
        caseStudyCta: "اقرأ دراسة الحالة",
        caseStudy: {
          title: "وضوح — Wudooh",
          subtitle: "تطبيق يعرّف الخريج جاهزيته لوظيفة محددة",
          meta: [
            { label: "الدور", value: "صاحبة المشروع: الفكرة، المتطلبات، التجربة، الهوية، والنسخة الأولى" },
            { label: "الفترة", value: "نوفمبر – ديسمبر 2026" },
            { label: "النوع", value: "مشروع فردي في هاكثون نمكّن للذكاء الاصطناعي" },
          ],
          intro:
            "وضوح تطبيق عربي سهل يحاول استبدال التخمين بإجابة عملية: هل أنا جاهز لهذه الوظيفة بالذات؟ يبدأ المستخدم باختيار مسمى وظيفي ورفع سيرته، ثم يخوض اختبارًا قصيرًا يحصل بعده على نتيجة وفجوات وخطة تالية.",
          sections: [
            {
              heading: "فهم المشكلة",
              paragraphs: [
                "الخريج الجديد يقدّم على وظائف كثيرة، ويعدّل سيرته الذاتية لكل مسمى، ويلتحق بدورات بالتخمين دون أن يعرف ما الذي ينقصه للوظيفة المستهدفة.",
                "أجريت نقاشات شبه استبيانية غير رسمية مع 5 خريجات. قالت 3 منهن إنهن لا يعرفن المهارات المطلوبة للمسمى الذي يستهدفنه، وذكرت خريجتان أنهما لم تحصلا على وظيفة رغم التقديم ولم يصلهما رد واضح.",
              ],
              bullets: [
                "في تجربة على 300 طلب من خريجين جدد، لم يصل رد على قرابة 90% منها.",
                "الملاحظات مبنية على تجربة ومحادثات، وليست دراسة رسمية.",
              ],
            },
            {
              heading: "تعريف الحل والمتطلبات",
              paragraphs: [
                "اخترت أربعة مسميات أملك معرفة كافية بها لبناء أسئلة مرتبطة بمهاراتها: UX Research، وUI/UX Designer، وProduct Designer، وUI Designer.",
                "حللت من 2 إلى 3 إعلانات أو أوصاف وظيفية لكل مسمى، واستخرجت المهارات والمتطلبات المتكررة كأساس للاختبار.",
              ],
              bullets: [
                "اختبار من 10 أسئلة بالنقر، يقيس معرفة المستخدم بأربع مهارات لكل مسمى، بسؤالين لكل مهارة.",
                "النتيجة تجمع بين الإجابات الصحيحة وتحليل السيرة الذاتية مقارنة بمتطلبات الوظيفة.",
                "يعرض التطبيق نسبة جاهزية عامة ودرجة لكل مهارة، ثم يوضح المهارات المتقنة والفجوات ومصادر أو خطوات مقترحة لسدها.",
              ],
            },
            {
              heading: "رحلة المستخدم",
              paragraphs: [],
              bullets: [
                "اختيار مسمى وظيفي من أربعة مسميات ورفع السيرة الذاتية بصيغة PDF.",
                "الإجابة عن اختبار قصير يتغير حسب المسمى الوظيفي.",
                "قراءة مؤشر الجاهزية العام ودرجات المهارات.",
                "تحميل خطة سد الفجوات بصيغة PDF.",
              ],
            },
            {
              heading: "قرارات التصميم والثقة بالذكاء الاصطناعي",
              paragraphs: [
                "أثناء التجربة الذاتية اكتشفت خطأً في اسم أحد المصادر، فصححته وأضفت روابط مباشرة قابلة للنقر حتى يستطيع المستخدم الوصول إلى المصدر والتحقق منه.",
                "فصلت خطة سد الفجوات عن نتيجة التحليل لأن التصميم الأول جمعهما في صفحة طويلة. كما أجلت المساعد الذكي لنسخة لاحقة، وحددت أربعة مسميات فقط لأن كل مسمى يحتاج أسئلة وقاعدة بيانات وخادمًا مناسبًا.",
              ],
              bullets: [
                "وضعت تعليمات صريحة تمنع الذكاء الاصطناعي من اختراع مهارات أو مصادر لم أطلبها.",
                "اخترت الروابط والمصادر وتحققت منها بنفسي بدل ترك الذكاء الاصطناعي يؤلفها.",
              ],
            },
          ],
          nextStep:
            "الخطوة التالية هي اختبار التطبيق مع 3 إلى 5 خريجين لقياس الإكمال والثقة بالنتيجة، وسؤالهم عما إذا ظهر لهم شيء غير حقيقي.",
        },
      },
      {
title: "تطبيق أو أداة قادمة",
status: "مسودة",
description: "بطاقة جاهزة لاستقبال مشروع حديث من أعمال لمى البرمجية.",
tags: ["Frontend", "Backend", "UX"],
accent: "coral",
icon: "bolt",
liveUrl: "",
githubUrl: "",
liveLabel: "",
githubLabel: "",
guideUrl: "",
prototypeUrl: "",
guideLabel: "",
prototypeLabel: "",
caseStudyCta: "",
        caseStudy: null,
      },
      {
title: "جرّبوا ميم 2026",
status: "تجربة جانبية",
description:
  "تجربة تفاعلية ثنائية اللغة تلخّص سنة 2026 بصورة أو ملصق. ارفع أفضل ميم لديك أو شاهد ملصقًا عشوائيًا من مشاركات الآخرين. النسخة الحالية محدودة ومساحة التخزين فيها صغيرة.",
tags: ["Side experiment", "Bilingual", "Web app"],
accent: "lilac",
icon: "sparkle",
liveUrl: "https://sticker-2026.lamaz2002.workers.dev/?locale=en",
githubUrl: "",
liveLabel: "جرّبي التجربة",
githubLabel: "",
guideUrl: "",
prototypeUrl: "",
guideLabel: "",
prototypeLabel: "",
caseStudyCta: "",
        caseStudy: null,
      },
    ],
  },
  stories: {
    kicker: "سجل المهام",
    heading: "قصص المستخدم التسع — FinWise",
    intro:
      "كتبت هذه القصص في 2026 بعد المشروع، للتدرب على تحويل المتطلبات إلى صيغة Agile مع معايير قبول واضحة.",
    numberLabel: "قصة",
    acceptanceLabel: "معيار القبول",
    items: [
      {
        text: "بصفتي مستخدمًا، أريد تسجيل مصروف بمبلغ وفئة وتاريخ، حتى أتابع أين يذهب مالي.",
        acceptance: "الحقول الثلاثة مطلوبة، ويظهر المصروف في السجل فور الحفظ.",
      },
      {
        text: "أريد تحديد ميزانية شهرية لكل فئة، حتى أتحكم في إنفاقي.",
        acceptance: "أستطيع تحديد مبلغ لكل فئة ورؤية المتبقي.",
      },
      {
        text: "أريد تنبيهًا عند وصولي إلى 80% من ميزانية الفئة، حتى أعدّل قبل التجاوز.",
        acceptance: "يصل إشعار عند 80% وآخر عند 100%.",
      },
      {
        text: "أريد رؤية مخطط ملخص شهري، حتى أفهم عادات إنفاقي.",
        acceptance: "يعرض المخطط نسبة كل فئة من إجمالي الإنفاق.",
      },
      {
        text: "أريد تسجيل مصادر دخلي ومبالغها، حتى أرى رصيدي بدقة.",
        acceptance: "أدخل المبلغ والمصدر والتاريخ، ويتحدث الرصيد فورًا.",
      },
      {
        text: "أريد تحديد هدف ادخار بمبلغ مستهدف وموعد نهائي، حتى أدّخر لشيء محدد.",
        acceptance: "أدخل اسمًا ومبلغًا وتاريخًا، وأرى المبلغ المتبقي.",
      },
      {
        text: "أريد رؤية تقدمي نحو كل هدف ادخار، حتى أبقى متحمسًا.",
        acceptance: "تظهر نسبة الإنجاز وتتحدث عند إضافة مبلغ.",
      },
      {
        text: "أريد تقريرًا أسبوعيًا لدخلي ومصروفاتي، حتى أراجع عاداتي قصيرة المدى.",
        acceptance:
          "يعرض إجمالي الدخل وإجمالي المصروفات وأكثر فئة إنفاقًا في الأسبوع.",
      },
      {
        text: "أريد تقريرًا شهريًا يقارن إنفاقي بميزانيتي، حتى أخطط للشهر القادم.",
        acceptance: "يقارن الإنفاق الفعلي بالميزانية لكل فئة.",
      },
    ],
  },
  experience: {
    kicker: "سجل الرحلة",
    heading: "الخبرة العملية",
    sub: "أول احتكاك حقيقي بالأنظمة التي يستخدمها الناس كل يوم.",
    items: [
      {
        role: "متدربة تطوير ويب وتطبيقات وتقنية",
        org: "الشركة الوطنية لوساطة التأمين",
        location: "الرياض",
        period: "يناير 2025 – مارس 2025",
        bullets: [
          "تدقيق منصتين رقميتين (ويب وجوال) من ناحية الأداء وإمكانية الوصول والأمان، وتوثيق النتائج مع توصيات التحسين في تقارير للمشرف المباشر.",
          "التحقيق في أخطاء 5xx وحلّها عبر تحليل أكواد PHP وPython وتشغيل أوامر تشخيصية.",
          "اختبار رحلات المستخدم على منصة «أمن» للوساطة التأمينية، بما يشمل خدمات الدفع الإلكتروني، واقتراح تحسينات على رحلة المستخدم.",
          "بناء نماذج أولية لواجهات الجوال بـ Flutter بما يتوافق مع معايير الهوية.",
        ],
        tags: ["Auditing", "PHP", "Python", "Flutter", "User Flows"],
      },
    ],
  },
  skills: {
    kicker: "حقيبة العتاد",
    heading: "المهارات",
    sub: "خمس حزم أساسية أستخدمها في كل مشروع.",
    items: [
      {
        id: "analysis",
        name: "تحليل النظم",
        icon: "analysis",
        blurb: "تحويل الحاجة إلى متطلب مكتوب يمكن البناء عليه.",
        items: [
          "تحليل المتطلبات",
          "توثيق المتطلبات الوظيفية",
          "تحديد أصحاب المصلحة",
          "تحديد نطاق المشروع",
          "التوثيق التقني",
          "قصص المستخدم",
        ],
      },
      {
        id: "modeling",
        name: "النمذجة",
        icon: "modeling",
        blurb: "رسم النظام قبل بنائه حتى يراه الجميع بالصورة نفسها.",
        items: [
          "UML: حالة الاستخدام",
          "UML: النشاط",
          "UML: التتابع",
          "مخططات تدفق البيانات",
          "نمذجة سير العمل",
        ],
      },
      {
        id: "data",
        name: "البيانات",
        icon: "data",
        blurb: "أساس متين في قواعد البيانات، وتعلّم مستمر.",
        items: [
          "SQL (معتمدة من Oracle)",
          "أساسيات قواعد البيانات",
          "التحقق من البيانات",
          "أدرس حاليًا SQL وPower BI",
        ],
      },
      {
        id: "ux",
        name: "أبحاث تجربة المستخدم",
        icon: "ux",
        blurb: "الاستماع للمستخدم قبل رسم أي واجهة.",
        items: [
          "تصميم الاستبيانات",
          "اختبار قابلية الاستخدام",
          "Figma",
          "Justinmind",
        ],
      },
      {
        id: "testing",
        name: "الاختبار واستكشاف الأخطاء",
        icon: "testing",
        blurb: "لا أكتفي بأن الشيء يعمل؛ أتحقق من أنه يعمل جيدًا للجميع.",
        items: [
          "تدقيق الأداء",
          "تدقيق الأمان",
          "إمكانية الوصول",
          "تصحيح الأخطاء في PHP وPython",
        ],
      },
    ],
  },
  education: {
    kicker: "الإنجازات",
    heading: "التعليم والشهادات",
    degree: {
      title: "بكالوريوس تقنية المعلومات",
      school: "جامعة الأميرة نورة بنت عبدالرحمن",
      years: "2020 – 2025",
      gpaLabel: "المعدل",
      gpa: "3.70 / 5",
    },
    certsTitle: "الشهادات المهنية",
    certsCount: "7 شهادات",
    certs: [
      {
        name: "Microsoft Azure AI Fundamentals (AI-900)",
        issuer: "Microsoft",
        year: "2026",
      },
      {
        name: "Elevate: Women Empowerment in AI",
        issuer: "UNESCO ICAIRE مع Microsoft",
        year: "2025",
      },
      { name: "GRC", issuer: "مؤسسة مسك", year: "2025" },
      {
        name: "Cybersecurity Fundamentals",
        issuer: "IBM SkillsBuild",
        year: "2024",
      },
      {
        name: "Fundamentals of AI",
        issuer: "SDAIA مع Microsoft",
        year: "2024",
      },
      { name: "CCNA: Introduction to Networks", issuer: "Cisco", year: "2022" },
      { name: "Oracle SQL Foundation", issuer: "Oracle", year: "2021" },
    ],
  },
  contact: {
    kicker: "نهاية المستوى",
    heading: "جاهزة للمهمة القادمة",
    lead: "أبحث عن دور محللة نظم تقنية أو تدريب، في فريق يحب أن يفهم المشكلة قبل أن يحلها.",
    emailLabel: "البريد الإلكتروني",
    email: "lamaz20official@gmail.com",
    linkedinLabel: "لينكدإن",
    linkedinText: "lama-zamzami-943637193",
    linkedin: "https://linkedin.com/in/lama-zamzami-943637193",
    note: "أرد عادة خلال يوم عمل واحد. أرحب بالأسئلة عن المشاريع أو عن طريقة عملي.",
    availability: "الحالة: متاحة",
    ctaEmail: "أرسل بريدًا",
    ctaLinkedin: "افتح لينكدإن",
  },
  footer: {
    line: "صُنع بحب وبكسل في الرياض",
    rights: "© 2026 لمى زمزمي",
    builtWith: "React · Pixel by hand",
  },
};

export type Content = typeof ar;

const en: Content = {
  dir: "ltr",
  langName: "English",
  switchTo: "العربية",
  meta: {
    title: "Lama Zamzami — Systems Analyst",
    description:
      "Portfolio of Lama Zamzami, a systems analyst and 2025 IT graduate in Riyadh: requirements analysis, system modeling, user research, and AI products.",
  },
  nav: [
    { id: "home", label: "Start" },
    { id: "about", label: "About" },
    { id: "ux-product", label: "UX Research" },
    { id: "projects", label: "Projects" },
    { id: "software", label: "Modern builds" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Certs" },
    { id: "contact", label: "Contact" },
  ],
  ui: {
    menu: "Menu",
    close: "Close",
    themeDay: "Day mode",
    themeNight: "Night mode",
    soundOn: "Turn game sound on",
    soundOff: "Turn game sound off",
    openProject: "Open file",
    viewDetails: "Details",
    role: "Role",
    period: "Period",
    deliverables: "Deliverables",
    tags: "Skills used",
    copyEmail: "Copy email",
    copied: "Copied",
    backToTop: "Back to top",
    scroll: "Scroll down",
    langToggle: "Switch language",
    skip: "Skip to content",
  },
  hero: {
    eyebrow: "Player 1 · Systems Analyst",
    name: "Lama Zamzami",
    roleAr: "محللة نظم",
    roleEn: "Systems Analyst",
    lead: "I turn what users need into requirements a team can build.",
    sub: "Information Technology graduate (2025) in Riyadh. I work on requirements analysis, system modeling, and user research, with a focus on AI products.",
    ctaProjects: "Explore projects",
    ctaContact: "Get in touch",
    stats: [
      { value: "3.70", label: "GPA out of 5" },
      { value: "3", label: "Projects" },
      { value: "7", label: "Certificates" },
      { value: "2025", label: "Graduated" },
    ],
    status: "Open to work and internships",
    characterCaption: "Me, pixel edition",
    customize: "Change style",
    styleScarf: "Scarf style",
    styleHair: "Hair style",
    tapHint: "Tap me",
    speech: [
      "Hi, I'm Lama. I model systems and map them out before the first line of code.",
      "A vague requirement is a project's first enemy.",
      "My favourite moment? When a user says: that's exactly what I meant.",
      "I draw UML like a canvas and read a data-flow diagram like a map.",
      "Currently studying SQL and Power BI… yes, I enjoy tables.",
    ],
    screenLines: [
      "> requirements",
      "> UML model",
      "> DFD doc",
      "> user journey",
    ],
  },
  about: {
    kicker: "Profile",
    heading: "About me",
    sub: "From idea to requirement, from requirement to a system that works.",
    paragraphs: [
      "I started my IT journey at Princess Nourah bint Abdulrahman University and graduated in 2025 with a 3.70/5 GPA. Along the way I found that what I love isn't writing the code — it's the question that comes first: what does the user actually need? And how does that need become a clear requirement, a model the team understands, and a decision we can measure?",
      "I worked on three very different projects: a medical AI system for early detection of diabetic retinopathy, a budget-tracking app called FinWise, and UX research for a home-healthcare app, CaringHands. In each one my role was the bridge between the idea and the build.",
      "During my internship at National Insurance Brokers Co, I met the gap between a theoretical requirement and a real system: auditing two platforms, investigating and fixing 5xx errors, and testing user flows in electronic payments.",
      "I'm now looking for a Technical Systems Analyst role or internship, and building my skills in SQL and Power BI.",
    ],
    cardTitle: "Player card",
    cardFields: [
      { label: "Name", value: "Lama Zamzami" },
      { label: "Role", value: "Systems Analyst" },
      { label: "City", value: "Riyadh, Saudi Arabia" },
      { label: "Education", value: "BSc Information Technology, 2025" },
      { label: "Focus", value: "Requirements analysis & system modeling" },
      { label: "Status", value: "Open to work and internships" },
      { label: "Studying", value: "SQL & Power BI" },
      { label: "Languages", value: "Arabic (native) · English (professional)" },
    ],
    quote:
      "My strongest tool is one word: why. I keep asking until the requirement is clear.",
  },
  uxProduct: {
    kicker: "SECOND CAREER TRACK",
    heading: "UX Research | AI Product",
    sub: "I study user needs and turn insights into clearer, more trustworthy product decisions.",
    role: "UX Researcher | AI Products",
    positioning:
      "A track combining user research, experience evaluation, product design, and AI risk thinking to build useful products that can be tested.",
    focus: [
      {
        title: "User research & evaluation",
        icon: "cursor",
        description: "I start with the problem, using research to understand needs and check whether the experience is clear.",
        items: ["Survey design", "Usability testing", "Problem framing", "Success metrics"],
      },
      {
        title: "AI products",
        icon: "sparkle",
        description: "I think about trust, sources, and invented content when designing AI-enabled experiences.",
        items: ["AI risk assessment", "User trust", "Product discovery", "AI-assisted prototyping"],
      },
      {
        title: "Journey & prototype design",
        icon: "nodes",
        description: "I turn research insights into a clear journey and screens that can be tested and built.",
        items: ["User journey design", "Figma", "Justinmind", "Flutter prototyping"],
      },
      {
        title: "From research to product",
        icon: "chart",
        description: "I connect research findings to requirements, decisions, and first-version deliverables.",
        items: ["Requirements analysis", "User stories", "Acceptance criteria", "Brand identity"],
      },
    ],
    evidenceTitle: "Evidence from my projects",
    evidence: [
      {
        title: "Wudooh — وضوح",
        meta: "Solo project · Nmkkn Hackathon · MVP",
        description:
          "Turned a graduate job-search pain point into a product opportunity: spoke with 5 graduates, analyzed 2–3 job ads per title, and designed and built an Arabic MVP that measures readiness and recommends a gap-closing plan.",
        tags: ["Research", "AI Product", "MVP"],
      },
      {
        title: "CaringHands",
        meta: "UX research project · May 2023",
        description:
          "Combined survey design with usability testing, then translated student feedback into iterative improvements in Figma and Justinmind rather than stopping at data collection.",
        tags: ["Survey", "Usability", "Figma"],
      },
      {
        title: "User Experience with AI Agents",
        meta: "Independent study · In progress",
        description:
          "Designing an open-ended survey to understand expectations, trust, and review habits around AI-agent outputs, with the goal of turning trust signals into measurable research questions.",
        tags: ["AI agents", "Trust", "Open-ended research"],
      },
    ],
    note:
      "This track complements my systems analysis background: I understand the user first, then document what the product and team need.",
    cta: "Explore Wudooh",
    ctaHref: "#software",
  },
  projects: {
    kicker: "Project archive",
    heading: "Selected projects",
    sub: "Three projects, three different ways of understanding the user before building.",
    openHint: "Click a card to open the full file",
    items: [
      {
        id: "retina",
        index: "01",
        title: "Diabetic Retinopathy Detection",
        enTitle: "Diabetic Retinopathy Detection and Classification",
        kind: "Capstone project",
        period: "Aug 2024 – Mar 2025",
        accent: "coral",
        summary:
          "A medical AI system for early-stage detection and classification of diabetic retinopathy, built with quantum computing in Python.",
        role: "Requirements analysis, modeling and technical documentation",
        bullets: [
          "Defined the system requirements.",
          "Produced UML diagrams, sequence diagrams, and data flow diagrams (DFD).",
          "Contributed to research, technical documentation, and the shared implementation of the classification model.",
        ],
        tags: ["UML", "DFD", "Python", "Quantum Computing", "Medical AI"],
        storiesCta: "",
      },
      {
        id: "finwise",
        index: "02",
        title: "FinWise — budget tracking",
        enTitle: "FinWise, a budget-tracking app",
        kind: "Team academic project",
        period: "Sep 2023",
        accent: "teal",
        summary:
          "A team project designing an app to track income, expenses, budgets and savings goals. We worked in weekly phases and I took part in every one.",
        role: "Scoping, requirements documentation and user stories",
        bullets: [
          "Defined scope, objectives and target audience with the team, and documented functional requirements.",
          "Co-produced UML and system diagrams.",
          "Contributed to role assignment, task timelines and a hypothetical project budget.",
          "Wrote 9 user stories with acceptance criteria afterwards in 2026, to practise turning requirements into Agile format.",
        ],
        tags: ["User Stories", "Agile", "UML", "Requirements"],
        storiesCta: "Read the 9 user stories",
      },
      {
        id: "caring",
        index: "03",
        title: "CaringHands — home healthcare",
        enTitle: "CaringHands, home-healthcare app UX research",
        kind: "UX research project",
        period: "May 2023",
        accent: "lilac",
        summary:
          "UX research for a home-healthcare app, from designing the survey to usability testing and iterative design improvements.",
        role: "Research design and usability testing",
        bullets: [
          "Designed and ran a survey for university students.",
          "Conducted usability testing sessions.",
          "Applied the findings to iterative design improvements in Figma and Justinmind.",
        ],
        tags: ["UX Research", "Figma", "Justinmind", "Usability Testing"],
        storiesCta: "",
      },
    ],
  },
  softwareProjects: {
    kicker: "NEW PROJECT FILE",
    heading: "Modern software projects",
    sub: "Experiments that start with a problem and become a product journey you can try.",
    aside: "BUILD LAB",
    items: [
      {
        title: "Wudooh — وضوح",
        status: "Nmkkn AI Hackathon",
        description:
          "An Arabic web app that helps fresh graduates understand their readiness for a specific job, identify skill gaps, and get a practical plan to close them.",
        tags: ["AI Product", "UX Research", "MVP", "Lovable"],
        accent: "teal",
        icon: "nodes",
        liveUrl: "https://design-role-compass.lovable.app",
        githubUrl: "https://github.com/lamaz2002/Wudooh-final-App",
        liveLabel: "Try the app",
        githubLabel: "View GitHub",
        guideUrl: "https://github.com/lamaz2002/wudooh-guide",
        prototypeUrl: "https://github.com/lamaz2002/Wudooh_prototyp",
        guideLabel: "Brand guide",
        prototypeLabel: "Prototype",
        caseStudyCta: "Read the case study",
        caseStudy: {
          title: "Wudooh — وضوح",
          subtitle: "An app that tells graduates how ready they are for a specific job",
          meta: [
            { label: "Role", value: "Founder: concept, requirements, experience, identity, and first version" },
            { label: "Period", value: "Nov – Dec 2026" },
            { label: "Type", value: "Solo project in the Nmkkn AI Hackathon" },
          ],
          intro:
            "Wudooh is a simple Arabic app built around one practical question: am I ready for this exact job? A user selects a job title and uploads a CV, then takes a short test and receives a readiness result, skill gaps, and a next-step plan.",
          sections: [
            {
              heading: "Understanding the problem",
              paragraphs: [
                "Fresh graduates apply widely, rewrite their CVs for each title, and take courses by guesswork without knowing what they are missing for the job they want.",
                "I held informal, survey-like conversations with 5 female graduates. Three said they did not know which skills were required for the title they wanted, and two had not received a job despite applying and had not received a clear response.",
              ],
              bullets: [
                "In an experience involving 300 applications by fresh graduates, about 90% received no reply.",
                "These observations come from experience and conversations, not a formal study.",
              ],
            },
            {
              heading: "Defining the solution and requirements",
              paragraphs: [
                "I selected four titles I know well enough to write skill-specific questions for: UX Research, UI/UX Designer, Product Designer, and UI Designer.",
                "I analyzed 2–3 job ads or job descriptions for each title and extracted recurring skills and requirements as the basis for the test.",
              ],
              bullets: [
                "A 10-question tap-to-answer test measures knowledge of four skills per title, with two questions per skill.",
                "The result combines correct answers with CV analysis against the role requirements.",
                "The app shows an overall readiness percentage and a score per skill, then identifies strengths, gaps, and suggested resources or steps for each gap.",
              ],
            },
            {
              heading: "User journey",
              paragraphs: [],
              bullets: [
                "Choose one of four job titles and upload a CV as a PDF.",
                "Answer a short test that changes with the selected title.",
                "Read the overall readiness indicator and skill scores.",
                "Download the gap-closing plan as a PDF.",
              ],
            },
            {
              heading: "Design decisions and AI trust",
              paragraphs: [
                "During self-testing I found an error in a source name, corrected it, and added clickable direct links so users can reach and verify the source.",
                "I separated the gap-closing plan from the analysis result because the first design put both on one long page. I also postponed the AI assistant to a later version and limited the first release to four titles because each title needs its own questions, database, and backend.",
              ],
              bullets: [
                "I added explicit instructions to prevent the AI from inventing skills or sources I did not request.",
                "I selected and verified the links and sources myself instead of letting the AI generate them.",
              ],
            },
          ],
          nextStep:
            "The next step is to test the app with 3–5 graduates to measure completion and trust in the result, and ask whether anything appeared invented.",
        },
      },
      {
title: "Upcoming app or tool",
status: "Draft",
description:
  "A ready-to-fill card for one of Lama's modern software builds.",
tags: ["Frontend", "Backend", "UX"],
accent: "coral",
icon: "bolt",
liveUrl: "",
githubUrl: "",
liveLabel: "",
githubLabel: "",
guideUrl: "",
prototypeUrl: "",
guideLabel: "",
prototypeLabel: "",
caseStudyCta: "",
        caseStudy: null,
      },
      {
title: "Try Meme 2026",
status: "Side experiment",
description:
  "A bilingual interactive experiment for summing up 2026 with a meme or sticker. Upload your favourite meme or browse a random sticker from someone else. The current version is limited, with small storage capacity.",
tags: ["Side experiment", "Bilingual", "Web app"],
accent: "lilac",
icon: "sparkle",
liveUrl: "https://sticker-2026.lamaz2002.workers.dev/?locale=en",
githubUrl: "",
liveLabel: "Try the experiment",
githubLabel: "",
guideUrl: "",
prototypeUrl: "",
guideLabel: "",
prototypeLabel: "",
caseStudyCta: "",
        caseStudy: null,
      },
    ],
  },
  stories: {
    kicker: "Quest log",
    heading: "The 9 user stories — FinWise",
    intro:
      "I wrote these in 2026 after the project, to practise turning requirements into Agile format with clear acceptance criteria.",
    numberLabel: "Story",
    acceptanceLabel: "Acceptance",
    items: [
      {
        text: "As a user, I want to record an expense with amount, category and date, so that I can track where my money goes.",
        acceptance:
          "All three fields are required, and the expense appears in the log right after saving.",
      },
      {
        text: "As a user, I want to set a monthly budget per category, so that I can control my spending.",
        acceptance: "I can set an amount per category and see what is left.",
      },
      {
        text: "As a user, I want to be alerted when I reach 80% of a category budget, so that I can adjust before overspending.",
        acceptance: "A notification arrives at 80% and again at 100%.",
      },
      {
        text: "As a user, I want to see a monthly summary chart, so that I can understand my spending habits.",
        acceptance: "The chart shows each category's share of total spending.",
      },
      {
        text: "As a user, I want to record my income sources and amounts, so that I can see my balance accurately.",
        acceptance:
          "I enter amount, source and date, and the balance updates right away.",
      },
      {
        text: "As a user, I want to set a savings goal with a target amount and deadline, so that I can save toward something specific.",
        acceptance:
          "I enter a name, amount and date, and see the amount remaining.",
      },
      {
        text: "As a user, I want to see my progress toward each savings goal, so that I stay motivated.",
        acceptance:
          "A completion percentage shows and updates when I add money.",
      },
      {
        text: "As a user, I want a weekly report of my income and expenses, so that I can review my short-term habits.",
        acceptance:
          "It shows total income, total expenses and the top spending category of the week.",
      },
      {
        text: "As a user, I want a monthly report comparing my spending to my budget, so that I can plan the next month.",
        acceptance:
          "It compares actual spending with the budget for each category.",
      },
    ],
  },
  experience: {
    kicker: "Journey log",
    heading: "Experience",
    sub: "A first real encounter with the systems people use every day.",
    items: [
      {
        role: "Web and Application Development and Technology Intern",
        org: "National Insurance Brokers Co",
        location: "Riyadh",
        period: "Jan 2025 – Mar 2025",
        bullets: [
          "Audited 2 digital platforms (web and mobile) for performance, accessibility and security, and documented findings with improvement recommendations in reports for my direct supervisor.",
          "Investigated and resolved 5xx server errors by analyzing PHP and Python code and running diagnostic commands.",
          "Tested user flows on the Ammn insurance brokerage platform, including electronic payment services, and proposed improvements to the user journey.",
          "Prototyped mobile interfaces in Flutter aligned with brand standards.",
        ],
        tags: ["Auditing", "PHP", "Python", "Flutter", "User Flows"],
      },
    ],
  },
  skills: {
    kicker: "Inventory",
    heading: "Skills",
    sub: "Five core packs I bring to every project.",
    items: [
      {
        id: "analysis",
        name: "Systems analysis",
        icon: "analysis",
        blurb:
          "Turning a need into a written requirement the team can build on.",
        items: [
          "Requirements analysis",
          "Functional requirements documentation",
          "Stakeholder identification",
          "Project scoping",
          "Technical documentation",
          "User stories",
        ],
      },
      {
        id: "modeling",
        name: "Modeling",
        icon: "modeling",
        blurb:
          "Drawing the system before building it, so everyone sees the same picture.",
        items: [
          "UML: use case",
          "UML: activity",
          "UML: sequence",
          "Data flow diagrams",
          "Workflow modeling",
        ],
      },
      {
        id: "data",
        name: "Data",
        icon: "data",
        blurb: "A solid database foundation, still learning every week.",
        items: [
          "SQL (Oracle certified)",
          "Database fundamentals",
          "Data validation",
          "Currently studying SQL & Power BI",
        ],
      },
      {
        id: "ux",
        name: "UX research",
        icon: "ux",
        blurb: "Listening to users before drawing a single screen.",
        items: ["Survey design", "Usability testing", "Figma", "Justinmind"],
      },
      {
        id: "testing",
        name: "Testing & troubleshooting",
        icon: "testing",
        blurb: "Not just that it works — that it works well for everyone.",
        items: [
          "Performance audits",
          "Security audits",
          "Accessibility",
          "Debugging in PHP & Python",
        ],
      },
    ],
  },
  education: {
    kicker: "Achievements",
    heading: "Education & certifications",
    degree: {
      title: "Bachelor of Information Technology",
      school: "Princess Nourah bint Abdulrahman University",
      years: "2020 – 2025",
      gpaLabel: "GPA",
      gpa: "3.70 / 5",
    },
    certsTitle: "Professional certificates",
    certsCount: "7 certificates",
    certs: [
      {
        name: "Microsoft Azure AI Fundamentals (AI-900)",
        issuer: "Microsoft",
        year: "2026",
      },
      {
        name: "Elevate: Women Empowerment in AI",
        issuer: "UNESCO ICAIRE with Microsoft",
        year: "2025",
      },
      { name: "GRC", issuer: "Misk Foundation", year: "2025" },
      {
        name: "Cybersecurity Fundamentals",
        issuer: "IBM SkillsBuild",
        year: "2024",
      },
      {
        name: "Fundamentals of AI",
        issuer: "SDAIA with Microsoft",
        year: "2024",
      },
      { name: "CCNA: Introduction to Networks", issuer: "Cisco", year: "2022" },
      { name: "Oracle SQL Foundation", issuer: "Oracle", year: "2021" },
    ],
  },
  contact: {
    kicker: "End of level",
    heading: "Ready for the next quest",
    lead: "I'm looking for a Technical Systems Analyst role or internship, on a team that likes to understand the problem before solving it.",
    emailLabel: "Email",
    email: "lamaz20official@gmail.com",
    linkedinLabel: "LinkedIn",
    linkedinText: "lama-zamzami-943637193",
    linkedin: "https://linkedin.com/in/lama-zamzami-943637193",
    note: "I usually reply within one working day. Happy to answer questions about the projects or how I work.",
    availability: "Status: available",
    ctaEmail: "Send an email",
    ctaLinkedin: "Open LinkedIn",
  },
  footer: {
    line: "Made with love and pixels in Riyadh",
    rights: "© 2026 Lama Zamzami",
    builtWith: "React · Pixel by hand",
  },
};

export const CONTENT: Record<Lang, Content> = { ar, en };
