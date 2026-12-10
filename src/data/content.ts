export type Lang = "ar" | "fr";

export type IconName =
  | "stethoscope"
  | "activity"
  | "sparkles"
  | "crown"
  | "syringe"
  | "baby"
  | "smile"
  | "shield"
  | "message"
  | "heart"
  | "clock"
  | "phone"
  | "microscope"
  | "clipboard"
  | "calendar"
  | "mappin"
  | "navigation";

/** Facts of the clinic (phone provided; other details generic until confirmed). */
export const CLINIC = {
  name: "عيادة الأسنان",
  phoneDisplay: "0675 98 69 10",
  phoneIntl: "+213675986910",
  phoneIntlDisplay: "+213 675 98 69 10",
  whatsapp: "https://wa.me/213675986910",
  hasPhone: true,
  mapsShort: "https://www.google.com/maps",
  mapsQuery: "عيادة الأسنان",
  city: "الجزائر",
  /** Weekly closing days as indexes of the days list (Saturday first). */
  closedDays: [] as number[],
  /** Opening hours per day, Saturday first. "00:00" means end of day. */
  hours: [
    { open: "08:00", close: "00:00" },
    { open: "08:00", close: "00:00" },
    { open: "08:00", close: "00:00" },
    { open: "08:00", close: "00:00" },
    { open: "08:00", close: "00:00" },
    { open: "08:00", close: "00:00" },
    { open: "16:00", close: "00:00" },
  ] as { open: string; close: string }[],
};

export interface ServiceItem {
  id: string;
  icon: IconName;
  title: string;
  short: string;
  long: string;
  bullets: string[];
}
export interface Point {
  icon: IconName;
  title: string;
  text: string;
}
export interface QA {
  q: string;
  a: string;
}
export interface Step {
  icon: IconName;
  title: string;
  text: string;
}
export interface QuickItem {
  icon: IconName;
  label: string;
  value: string;
  href: string;
  ltr?: boolean;
}

export interface Content {
  meta: { title: string; description: string };
  brand: { short: string; sub: string; full: string; clinic: string; clinicTitle: string };
  menu: string;
  close: string;
  langLabel: string;
  langAria: string;
  header: { cta: string };
  topbar: { address: string; open: string };
  nav: { id: string; label: string }[];
  hero: {
    eyebrow: string;
    titleA: string;
    titleHighlight: string;
    lead: string;
    ctaPrimary: string;
    ctaHint: string;
    ctaSecondary: string;
    chips: string[];
    cardPhone: { label: string };
    cardWelcome: { title: string; text: string };
    imageAlt: string;
  };
  quick: QuickItem[];
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    paragraphs: string[];
    points: Point[];
    quote: string;
    cta: string;
    imageAlt: string;
    badge: { title: string; sub: string };
  };
  services: {
    eyebrow: string;
    title: string;
    lead: string;
    bookThis: string;
    hint: string;
    items: ServiceItem[];
  };
  values: { eyebrow: string; title: string; lead: string; items: Point[] };
  journey: {
    eyebrow: string;
    title: string;
    lead: string;
    steps: Step[];
    card: { badge: string; title: string; rows: { days: string; time: string }[]; note: string };
  };
  smile: { eyebrow: string; title: string; text: string; cta: string; imageAlt: string };
  faq: {
    eyebrow: string;
    title: string;
    lead: string;
    items: QA[];
    nudge: { title: string; text: string; cta: string };
  };
  booking: {
    days: string[];
    info: {
      title: string;
      callNow: string;
      phone: { label: string; action: string };
      whatsapp: { label: string; action: string };
      address: { label: string; value: string; action: string };
      hours: { label: string; value: string };
    };
  };
  book: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    serviceLabel: string;
    anyService: string;
    dayLabel: string;
    anytime: string;
    hoursHint: string;
    errors: { name: string; phone: string };
    confirm: string;
    orCall: string;
    orSms: string;
    waIntro: string;
    requestTitle: string;
    close: string;
    successTitle: string;
    successText: string;
    qrCaption: string;
    qrAlt: string;
    openWhatsApp: string;
    sendSms: string;
    callClinic: string;
    copy: string;
    copied: string;
    edit: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    bookCta: string;
    callCta: string;
    smsCta: string;
    hoursTitle: string;
  };
  map: {
    eyebrow: string;
    title: string;
    lead: string;
    addressLabel: string;
    address: string;
    directions: string;
    closed: string;
    today: string;
    openNow: string;
    closedNow: string;
    note: string;
    iframeTitle: string;
  };
  footer: { about: string; links: string; contact: string; rights: string };
  mobileBar: { call: string; book: string };
  backToTop: string;
}

const ADDRESS_AR = "العنوان يُحدَّد عند تأكيد الموعد";
const ADDRESS_FR = "Adresse confirmée à la prise de rendez-vous";

const ar: Content = {
  meta: {
    title: "عيادة الأسنان — عناية متكاملة بأسنانك",
    description:
      "عيادة أسنان حديثة: عناية عامة، علاج الأعصاب، تجميل الأسنان، تقويم، تركيبات وجراحة فم. احجز موعدك: 0675 98 69 10",
  },
  brand: {
    short: "عيادتنا",
    sub: "عيادة الأسنان",
    full: "عيادة الأسنان — عناية متكاملة",
    clinic: "عيادة الأسنان",
    clinicTitle: "طب وجراحة الأسنان",
  },
  menu: "القائمة",
  close: "إغلاق",
  langLabel: "FR",
  langAria: "Changer la langue en français",
  header: { cta: "احجز موعداً" },
  topbar: { address: "العنوان يُحدَّد عند الحجز", open: "السبت – الخميس: 8 صباحاً – منتصف الليل · الجمعة: 4 مساءً – منتصف الليل" },
  nav: [
    { id: "home", label: "الرئيسية" },
    { id: "about", label: "عن العيادة" },
    { id: "services", label: "خدماتنا" },
    { id: "why", label: "لماذا نحن" },
    { id: "faq", label: "أسئلة شائعة" },
    { id: "contact", label: "تواصل معنا" },
  ],
  hero: {
    eyebrow: "عيادة الأسنان — عناية متكاملة",
    titleA: "مرحباً بكم في",
    titleHighlight: "عيادتنا",
    lead: "عناية متكاملة بأسنانك: فريق يستمع إليك ويشرح كل خطوة، أجهزة معقّمة بعد كل مريض، ومواعيد مريحة تناسب يومك.",
    ctaPrimary: "احجز موعدك",
    ctaHint: "أقل من دقيقة",
    ctaSecondary: "اكتشف خدماتنا",
    chips: ["طب وجراحة الأسنان", "أجهزة معقّمة بعد كل مريض", "مواعيد مريحة", "استقبال العائلات"],
    cardPhone: { label: "اتصل بنا" },
    cardWelcome: { title: "ابتسامة جميلة", text: "تبدأ من هنا" },
    imageAlt: "غرفة العلاج في عيادتنا",
  },
  quick: [
    { icon: "phone", label: "الهاتف", value: "0675 98 69 10", href: `tel:${CLINIC.phoneIntl}`, ltr: true },
    { icon: "clock", label: "أوقات العمل", value: "من 8 صباحاً إلى منتصف الليل", href: "#contact" },
    { icon: "mappin", label: "العنوان", value: ADDRESS_AR, href: "#contact" },
    { icon: "navigation", label: "الموقع على الخريطة", value: "افتح في Google Maps", href: CLINIC.mapsShort },
  ],
  about: {
    eyebrow: "عن العيادة",
    title: "عيادتنا — حيث تبدأ الابتسامة الجميلة",
    lead: "نؤمن أن زيارة طبيب الأسنان يجب أن تكون تجربة هادئة ومريحة، وفي أوقات تناسب جدولك.",
    paragraphs: [
      "تستقبل العيادة العائلات كاملة: من فحص الأطفال إلى التركيبات وتجميل الابتسامة. يبدأ كل علاج بالاستماع الجيد، ثم خطة واضحة تشرح الخيارات المتاحة وتكاليفها قبل البدء.",
      "نعتمد أجهزة حديثة ومواد عالية الجودة مع تعقيم صارم بعد كل مريض، ونستقبلك في أوقات مريحة حتى لا يتعارض علاجك مع عملك أو دراستك.",
    ],
    points: [
      { icon: "microscope", title: "فريق متخصص", text: "تشخيص دقيق وخطة علاج واضحة لكل مريض" },
      { icon: "shield", title: "تعقيم صارم", text: "أدوات معقّمة بالأوتوكلاف ومواد أحادية الاستخدام" },
      { icon: "clock", title: "ساعات عمل مريحة", text: "من 8 صباحاً إلى منتصف الليل تناسب جدولك" },
    ],
    quote: "رسالتنا: رعاية أسنان بجودة عالية، في أوقات مريحة، وبأسعار واضحة.",
    cta: "احجز زيارتك",
    imageAlt: "أدوات الأسنان معقّمة وجاهزة قبل كل جلسة",
    badge: { title: "عيادتنا", sub: "طب وجراحة الأسنان" },
  },
  services: {
    eyebrow: "خدماتنا",
    title: "عناية متكاملة لأسنان كل العائلة",
    lead: "من الفحص الدوري إلى تجميل الابتسامة، كل الخدمات في مكان واحد وبأسلوب واضح ومريح.",
    bookThis: "احجز هذه الخدمة",
    hint: "اختر خدمة للاطّلاع على التفاصيل",
    items: [
      { id: "general", icon: "stethoscope", title: "العناية العامة بالأسنان", short: "فحص، تنظيف، حشوات", long: "الأساس لصحة الفم: فحص دوري يكشف المشاكل مبكراً، تنظيف الجير والتصبغات، وعلاج التسوس بحشوات بلون الأسنان الطبيعي.", bullets: ["فحص دوري كل 6 أشهر", "تنظيف الجير بالأولتراسون", "حشوات مركّبة بلون الأسنان"] },
      { id: "root", icon: "activity", title: "علاج الأعصاب والجذور", short: "تخفيف الألم والالتهاب", long: "عندما يصل التسوس إلى عصب السن، يصبح علاج القنوات ضرورياً للحفاظ على السن الطبيعي. نُجريه تحت البنج الموضعي وبخطوات هادئة لتجربة مريحة قدر الإمكان.", bullets: ["تخفيف ألم الأسنان الحاد", "الحفاظ على السن بدل خلعه", "بنج موضعي قبل كل خطوة"] },
      { id: "cosmetic", icon: "sparkles", title: "تجميل الأسنان", short: "تبييض، قشور، حشوات جمالية", long: "ابتسامة أكثر إشراقاً وتناسقاً: تبييض بإشراف طبي داخل العيادة، حشوات تجميلية لإصلاح الشقوق والفراغات، وقشور لتصحيح اللون والشكل.", bullets: ["تبييض آمن بإشراف طبي", "إغلاق الفراغات بين الأسنان", "نتيجة طبيعية متناسبة"] },
      { id: "prostho", icon: "crown", title: "التيجان والتركيبات", short: "أطقم وجسور وتيجان", long: "استعادة وظيفة المضغ وجمال الابتسامة بعد فقدان أو تلف الأسنان: تيجان وجسور ثابتة، وأطقم جزئية أو كلية مريحة ومضبوطة المقاس.", bullets: ["تيجان وجسور ثابتة", "أطقم جزئية وكلية", "ضبط المقاس والراحة"] },
      { id: "ortho", icon: "smile", title: "تقويم الأسنان", short: "تقويم معدني وشفاف", long: "تصحيح اعوجاج الأسنان وسوء الإطباق بتقويم معدني أو شفاف، مع متابعة دورية لضمان ابتسامة متناسقة ووظيفة مضغ سليمة.", bullets: ["تقويم معدني وشفاف", "متابعة دورية", "ابتسامة متناسقة"] },
      { id: "surgery", icon: "syringe", title: "جراحة الفم", short: "خلع الأسنان والأضراس", long: "خلع الأسنان المتضررة أو الأضراس المطمورة تحت البنج الموضعي، مع تعليمات واضحة للعناية بعد العملية لتسريع الشفاء.", bullets: ["خلع بسيط وجراحي", "خلع الأضراس المطمورة", "تعليمات ما بعد الجراحة"] },
      { id: "kids", icon: "baby", title: "أسنان الأطفال", short: "عناية وقائية ممتعة", long: "نحرص على أن تكون أول زيارة لطفلك تجربة إيجابية: فحص وقائي، عناية وقائية للثلمات، وعلاج لطيف، مع تعليمهم طريقة التفريش الصحيحة.", bullets: ["أول زيارة بلا خوف", "حماية وقائية", "علاج لطيف لأسنان الأطفال"] },
    ],
  },
  values: {
    eyebrow: "لماذا نحن",
    title: "راحتك وثقتك أولويتنا",
    lead: "تفاصيل صغيرة تصنع الفرق بين زيارة عادية وتجربة مطمئنة.",
    items: [
      { icon: "shield", title: "تعقيم بعد كل مريض", text: "أدوات تُعقّم بالأوتوكلاف ومواد أحادية الاستخدام لكل جلسة." },
      { icon: "message", title: "شرح قبل كل إجراء", text: "خطة علاجية واضحة وتكاليف معلومة مسبقاً، بلا مفاجآت." },
      { icon: "heart", title: "نهج هادئ ولطيف", text: "بنج موضعي ووقت كافٍ للمرضى القلقين والأطفال." },
      { icon: "clock", title: "ساعات عمل مريحة", text: "نستقبلك من 8 صباحاً حتى منتصف الليل، قبل الدوام وبعده." },
    ],
  },
  journey: {
    eyebrow: "كيف تتم الزيارة",
    title: "أربع خطوات نحو ابتسامة مرتاحة",
    lead: "من أول تواصل إلى المتابعة، كل خطوة واضحة.",
    steps: [
      { icon: "phone", title: "اطلب موعدك", text: "أدخل اسمك ورقم هاتفك واليوم والخدمة في نموذج الحجز." },
      { icon: "microscope", title: "فحص شامل", text: "فحص دقيق للأسنان واللثة ومناقشة ما يقلقك." },
      { icon: "clipboard", title: "خطة علاجية واضحة", text: "نشرح الخيارات المتاحة وتكاليفها قبل البدء." },
      { icon: "calendar", title: "العلاج والمتابعة", text: "جلسات مريحة ومتابعة بعد كل إجراء." },
    ],
    card: {
      badge: "ساعات عمل مريحة",
      title: "أوقات العمل",
      rows: [
        { days: "السبت – الخميس", time: "8:00 صباحاً – 12:00" },
        { days: "الجمعة", time: "4:00 مساءً – 12:00" },
      ],
      note: "نستقبل المرضى بموعد مسبق من الصباح إلى منتصف الليل.",
    },
  },
  smile: {
    eyebrow: "تجميل الأسنان",
    title: "ابتسم بثقة… ابتسامتك تستحق",
    text: "تبييض بإشراف طبي، حشوات تجميلية، وقشور متناسقة مع لون أسنانك الطبيعي.",
    cta: "استشارة تجميلية",
    imageAlt: "ابتسامة مشرقة وأسنان صحية",
  },
  faq: {
    eyebrow: "أسئلة شائعة",
    title: "كل ما تودّ معرفته قبل زيارتك",
    lead: "إجابات مختصرة عن أكثر الأسئلة التي تصلنا.",
    items: [
      { q: "كم مرة يجب أن أزور طبيب الأسنان؟", a: "يُنصح بفحص دوري كل 6 أشهر للكشف المبكر عن التسوس وأمراض اللثة، ولتنظيف الجير بشكل احترافي." },
      { q: "هل علاج الأعصاب مؤلم؟", a: "يُجرى تحت البنج الموضعي، ومعظم المرضى يشعرون بارتياح بعد العلاج لأنه يزيل مصدر الألم. نخطو ببطء ونشرح كل خطوة." },
      { q: "هل التبييض آمن للأسنان؟", a: "عند إجرائه بإشراف طبيب الأسنان وبتركيز مناسب يكون آمناً. قد تشعر بحساسية مؤقتة تزول خلال أيام." },
      { q: "هل التقويم مناسب للكبار؟", a: "نعم، يمكن عمل التقويم في أي عمر طالما كانت اللثة والأسنان سليمة. يحدد الفحص النوع الأنسب: معدني أو شفاف." },
      { q: "ماذا أحضر في أول زيارة؟", a: "بطاقة التعريف، قائمة الأدوية التي تتناولها إن وُجدت، وأي أشعة أو تقارير سابقة. لا تنسَ إخبارنا بما يقلقك." },
      { q: "هل تستقبلون الأطفال؟", a: "نعم. نحرص على أن تكون زيارة الطفل ممتعة وإيجابية، مع نصائح وقائية للأهل." },
      { q: "ما هي أوقات العمل؟", a: "نستقبل المرضى من السبت إلى الخميس من 8:00 صباحاً إلى 12:00 منتصف الليل، ويوم الجمعة من 4:00 مساءً إلى 12:00 منتصف الليل." },
      { q: "كيف أحجز موعداً؟", a: `أدخل بياناتك في نموذج الحجز في هذه الصفحة، أو اتصلوا بالرقم ${CLINIC.phoneDisplay}.` },
    ],
    nudge: { title: "لم تجد إجابتك؟", text: "اتصل بنا أو أرسل سؤالك عبر واتساب، نسعد بمساعدتك.", cta: "اطرح سؤالك" },
  },
  booking: {
    days: ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"],
    info: {
      title: "معلومات التواصل",
      callNow: "اتصل الآن",
      phone: { label: "الهاتف", action: "اتصال" },
      whatsapp: { label: "واتساب", action: "مراسلة" },
      address: { label: "العنوان", value: `${ADDRESS_AR}، الجزائر`, action: "الاتجاهات" },
      hours: {
        label: "أوقات العمل",
        value: "السبت – الخميس 8:00 صباحاً – 12:00 منتصف الليل · الجمعة 4:00 مساءً – 12:00",
      },
    },
  },
  book: {
    title: "حجز موعد",
    subtitle: "أقل من دقيقة",
    nameLabel: "الاسم الكامل",
    namePlaceholder: "اكتب اسمك الكامل",
    phoneLabel: "رقم الهاتف",
    phonePlaceholder: "05XX XX XX XX",
    serviceLabel: "الخدمة",
    anyService: "استشارة عامة",
    dayLabel: "اليوم",
    anytime: "في أقرب وقت",
    hoursHint: "أوقات العمل: السبت – الخميس من 8:00 صباحاً إلى 12:00 منتصف الليل · الجمعة من 4:00 مساءً إلى 12:00 منتصف الليل",
    errors: { name: "يرجى إدخال الاسم الكامل", phone: "يرجى إدخال رقم هاتف صحيح من 10 أرقام" },
    confirm: "تأكيد الطلب",
    orCall: "أو اتصل مباشرة:",
    orSms: "أو أرسل رسالة قصيرة:",
    waIntro: "مرحباً، أودّ حجز موعد في عيادة الأسنان.",
    requestTitle: "تفاصيل الطلب",
    close: "إغلاق",
    successTitle: "تم تسجيل طلبك",
    successText: "رسالتك جاهزة في واتساب، اضغط «إرسال» وسنؤكد موعدك في أقرب وقت.",
    qrCaption: "على الحاسوب؟ امسح هذا الرمز بكاميرا هاتفك لإرسال الطلب.",
    qrAlt: "رمز QR لإرسال طلب الحجز",
    openWhatsApp: "إرسال الطلب عبر واتساب",
    sendSms: "إرسال رسالة قصيرة (SMS)",
    callClinic: "اتصال بالعيادة",
    copy: "نسخ تفاصيل الطلب",
    copied: "تم النسخ",
    edit: "تعديل الطلب",
  },
  contact: {
    eyebrow: "تواصل معنا",
    title: "احجز موعدك في أقل من دقيقة",
    lead: "أدخل بياناتك واليوم والخدمة، وسنؤكد موعدك في أقرب وقت.",
    bookCta: "احجز موعدك",
    callCta: "اتصال مباشر",
    smsCta: "رسالة قصيرة (SMS)",
    hoursTitle: "أوقات العمل",
  },
  map: {
    eyebrow: "موقعنا",
    title: "موقع العيادة",
    lead: "العنوان يُحدَّد عند تأكيد الموعد.",
    addressLabel: "العنوان",
    address: `${ADDRESS_AR}، الجزائر`,
    directions: "الاتجاهات عبر Google Maps",
    closed: "مغلق",
    today: "اليوم",
    openNow: "مفتوح الآن",
    closedNow: "مغلق الآن",
    note: "يُستحسن طلب موعد مسبق قبل الزيارة.",
    iframeTitle: "خريطة العيادة على Google Maps",
  },
  footer: {
    about: "عيادة الأسنان: عناية عامة، علاج الأعصاب، تجميل الأسنان، تقويم، تركيبات، جراحة فم وأسنان الأطفال — بمواعيد مريحة.",
    links: "روابط سريعة",
    contact: "تواصل",
    rights: "© {year} عيادة الأسنان. جميع الحقوق محفوظة.",
  },
  mobileBar: { call: "اتصال", book: "احجز موعدك" },
  backToTop: "العودة إلى الأعلى",
};

const fr: Content = {
  meta: {
    title: "Clinique dentaire — soins complets",
    description:
      "Clinique dentaire : soins généraux, traitement canalaire, esthétique, orthodontie, prothèses, chirurgie buccale et pédodontie. Rendez-vous : 0675 98 69 10",
  },
  brand: {
    short: "Notre clinique",
    sub: "Clinique dentaire",
    full: "Clinique dentaire — soins complets",
    clinic: "La clinique",
    clinicTitle: "Dentisterie",
  },
  menu: "Menu",
  close: "Fermer",
  langLabel: "عربية",
  langAria: "تغيير اللغة إلى العربية",
  header: { cta: "Rendez-vous" },
  topbar: { address: "Adresse confirmée à la réservation", open: "Sam. – jeu. 8h – minuit · vendredi 16h – minuit" },
  nav: [
    { id: "home", label: "Accueil" },
    { id: "about", label: "La clinique" },
    { id: "services", label: "Nos soins" },
    { id: "why", label: "Pourquoi nous" },
    { id: "faq", label: "FAQ" },
    { id: "contact", label: "Contact" },
  ],
  hero: {
    eyebrow: "Clinique dentaire — soins complets",
    titleA: "Bienvenue à",
    titleHighlight: "notre clinique",
    lead: "Des soins complets pour vos dents : une équipe qui vous écoute et explique chaque étape, du matériel stérilisé après chaque patient, et des horaires qui s'adaptent à votre journée.",
    ctaPrimary: "Prendre rendez-vous",
    ctaHint: "Moins d'une minute",
    ctaSecondary: "Découvrir nos soins",
    chips: ["Dentisterie générale", "Matériel stérilisé après chaque patient", "Horaires adaptés", "Accueil des familles"],
    cardPhone: { label: "Appeler" },
    cardWelcome: { title: "Un beau sourire", text: "commence ici" },
    imageAlt: "Salle de soins de la clinique",
  },
  quick: [
    { icon: "phone", label: "Téléphone", value: "0675 98 69 10", href: `tel:${CLINIC.phoneIntl}`, ltr: true },
    { icon: "clock", label: "Horaires", value: "Chaque jour de 8h à minuit", href: "#contact" },
    { icon: "mappin", label: "Adresse", value: ADDRESS_FR, href: "#contact" },
    { icon: "navigation", label: "Nous trouver", value: "Ouvrir dans Google Maps", href: CLINIC.mapsShort },
  ],
  about: {
    eyebrow: "La clinique",
    title: "Notre clinique — là où commence le beau sourire",
    lead: "Une visite chez le dentiste doit rester un moment calme et rassurant, à des horaires qui vous conviennent.",
    paragraphs: [
      "La clinique accueille toute la famille : du suivi des enfants aux prothèses et à l'esthétique du sourire. Chaque traitement commence par une écoute attentive, puis un plan clair qui présente les options et leurs coûts.",
      "Nous utilisons du matériel moderne et des matériaux de haute qualité, avec une stérilisation stricte après chaque patient, et nous vous recevons à des horaires confortables.",
    ],
    points: [
      { icon: "microscope", title: "Équipe spécialisée", text: "Diagnostic précis et plan de traitement clair" },
      { icon: "shield", title: "Stérilisation stricte", text: "Instruments stérilisés à l'autoclave et consommables à usage unique" },
      { icon: "clock", title: "Horaires étendus", text: "De 8h à minuit, avant et après le travail" },
    ],
    quote: "Notre mission : des soins de qualité, à des horaires confortables et à des prix clairs.",
    cta: "Réserver ma visite",
    imageAlt: "Instruments dentaires stérilisés et prêts avant chaque séance",
    badge: { title: "Notre clinique", sub: "Dentisterie" },
  },
  services: {
    eyebrow: "Nos soins",
    title: "Des soins complets pour toute la famille",
    lead: "Du contrôle régulier à l'esthétique du sourire, tous les soins au même endroit, dans un cadre clair et confortable.",
    bookThis: "Réserver ce soin",
    hint: "Choisissez un soin pour voir le détail",
    items: [
      { id: "general", icon: "stethoscope", title: "Soins dentaires généraux", short: "Examen, détartrage, soins", long: "La base d'une bonne santé bucco-dentaire : examen régulier, détartrage et traitement des caries avec des composites de la teinte naturelle des dents.", bullets: ["Contrôle tous les 6 mois", "Détartrage par ultrasons", "Composites de la teinte de vos dents"] },
      { id: "root", icon: "activity", title: "Traitement canalaire", short: "Soulager douleur et infection", long: "Quand la carie atteint le nerf, le traitement des canaux conserve la dent naturelle. Réalisé sous anesthésie locale, par étapes calmes.", bullets: ["Soulagement des douleurs aiguës", "Conserver la dent", "Anesthésie locale à chaque étape"] },
      { id: "cosmetic", icon: "sparkles", title: "Esthétique dentaire", short: "Blanchiment, facettes, composites", long: "Un sourire plus lumineux : blanchiment sous contrôle médical, composites esthétiques et facettes pour corriger la teinte et la forme.", bullets: ["Blanchiment encadré", "Fermeture des espaces", "Résultat naturel"] },
      { id: "prostho", icon: "crown", title: "Couronnes et prothèses", short: "Dentiers, bridges, couronnes", long: "Retrouver mastication et esthétique : couronnes, bridges fixes, prothèses partielles ou complètes confortables.", bullets: ["Couronnes et bridges", "Prothèses partielles et complètes", "Ajustage précis"] },
      { id: "ortho", icon: "smile", title: "Orthodontie", short: "Appareil métallique ou invisible", long: "Correction des dents mal alignées par appareil métallique ou invisible, avec un suivi régulier.", bullets: ["Appareil métallique ou invisible", "Suivi régulier", "Sourire harmonieux"] },
      { id: "surgery", icon: "syringe", title: "Chirurgie buccale", short: "Extractions et dents de sagesse", long: "Extraction des dents abîmées ou des dents de sagesse incluses sous anesthésie locale, avec des consignes claires.", bullets: ["Extractions simples et chirurgicales", "Dents de sagesse", "Consignes post-opératoires"] },
      { id: "kids", icon: "baby", title: "Dentisterie pédiatrique", short: "Prévention en douceur", long: "Une première visite positive : examen préventif, protection des sillons et soins en douceur.", bullets: ["Première visite sans peur", "Protection préventive", "Soins en douceur"] },
    ],
  },
  values: {
    eyebrow: "Pourquoi nous",
    title: "Votre confort et votre confiance d'abord",
    lead: "Les petits détails font la différence entre une simple visite et une expérience rassurante.",
    items: [
      { icon: "shield", title: "Stérilisation après chaque patient", text: "Instruments stérilisés à l'autoclave et consommables à usage unique." },
      { icon: "message", title: "Explication avant chaque geste", text: "Un plan clair et des coûts annoncés à l'avance." },
      { icon: "heart", title: "Approche calme et douce", text: "Anesthésie locale et temps suffisant pour les patients anxieux." },
      { icon: "clock", title: "Horaires étendus", text: "Nous vous recevons de 8h à minuit, avant et après le travail." },
    ],
  },
  journey: {
    eyebrow: "Le déroulé",
    title: "Quatre étapes vers un sourire serein",
    lead: "Du premier contact au suivi, chaque étape est claire.",
    steps: [
      { icon: "phone", title: "Demandez votre rendez-vous", text: "Indiquez votre nom, téléphone, le jour et le soin souhaité." },
      { icon: "microscope", title: "Examen complet", text: "Un examen précis et un temps d'écoute." },
      { icon: "clipboard", title: "Plan de traitement clair", text: "Nous expliquons les options et leurs coûts avant de commencer." },
      { icon: "calendar", title: "Soins et suivi", text: "Des séances confortables et un suivi après chaque acte." },
    ],
    card: {
      badge: "Horaires étendus",
      title: "Horaires",
      rows: [
        { days: "Samedi – Jeudi", time: "8h00 – minuit" },
        { days: "Vendredi", time: "16h00 – minuit" },
      ],
      note: "Nous recevons les patients sur rendez-vous, du matin à minuit.",
    },
  },
  smile: {
    eyebrow: "Esthétique dentaire",
    title: "Souriez avec confiance… votre sourire le mérite",
    text: "Blanchiment encadré, composites esthétiques et facettes harmonisées à la teinte naturelle de vos dents.",
    cta: "Consultation esthétique",
    imageAlt: "Sourire lumineux aux dents saines",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Tout savoir avant votre visite",
    lead: "Des réponses courtes aux questions les plus fréquentes.",
    items: [
      { q: "À quelle fréquence consulter ?", a: "Un contrôle tous les 6 mois est recommandé pour détecter tôt caries et maladies des gencives." },
      { q: "Le traitement canalaire fait-il mal ?", a: "Il est réalisé sous anesthésie locale et soulage la douleur. Nous avançons doucement et expliquons chaque étape." },
      { q: "Le blanchiment est-il sans danger ?", a: "Encadré par un chirurgien-dentiste, il est sans danger ; une sensibilité temporaire peut apparaître." },
      { q: "L'orthodontie est-elle possible à l'âge adulte ?", a: "Oui, à tout âge si dents et gencives sont saines. L'examen détermine l'appareil adapté." },
      { q: "Que faut-il apporter à la première visite ?", a: "Une pièce d'identité, la liste de vos médicaments et d'éventuelles radiographies." },
      { q: "Recevez-vous les enfants ?", a: "Oui, dans une ambiance positive avec des conseils préventifs pour les parents." },
      { q: "Quels sont les horaires ?", a: "Du samedi au jeudi de 8h00 à minuit, et le vendredi de 16h00 à minuit." },
      { q: "Comment prendre rendez-vous ?", a: `Remplissez le formulaire de cette page ou appelez le ${CLINIC.phoneDisplay}.` },
    ],
    nudge: { title: "Vous ne trouvez pas la réponse ?", text: "Appelez-nous ou écrivez-nous sur WhatsApp.", cta: "Poser ma question" },
  },
  booking: {
    days: ["Samedi", "Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"],
    info: {
      title: "Coordonnées",
      callNow: "Appeler maintenant",
      phone: { label: "Téléphone", action: "Appeler" },
      whatsapp: { label: "WhatsApp", action: "Écrire" },
      address: { label: "Adresse", value: `${ADDRESS_FR}, Algérie`, action: "Itinéraire" },
      hours: { label: "Horaires", value: "Sam. – jeu. 8h00 – minuit · vendredi 16h00 – minuit" },
    },
  },
  book: {
    title: "Prendre rendez-vous",
    subtitle: "Moins d'une minute",
    nameLabel: "Nom complet",
    namePlaceholder: "Votre nom complet",
    phoneLabel: "Numéro de téléphone",
    phonePlaceholder: "05XX XX XX XX",
    serviceLabel: "Soin",
    anyService: "Consultation générale",
    dayLabel: "Jour",
    anytime: "Au plus tôt",
    hoursHint: "Horaires : samedi – jeudi de 8h00 à minuit · vendredi de 16h00 à minuit",
    errors: { name: "Veuillez indiquer votre nom complet", phone: "Veuillez indiquer un numéro valide à 10 chiffres" },
    confirm: "Valider la demande",
    orCall: "ou appelez directement :",
    orSms: "ou envoyez un SMS :",
    waIntro: "Bonjour, je souhaite prendre rendez-vous à la clinique dentaire.",
    requestTitle: "Détails de la demande",
    close: "Fermer",
    successTitle: "Votre demande est prête",
    successText: "Votre message est prêt dans WhatsApp : appuyez sur « envoyer » et nous confirmerons rapidement.",
    qrCaption: "Sur ordinateur ? Scannez ce code avec la caméra de votre téléphone pour envoyer la demande.",
    qrAlt: "Code QR pour envoyer la demande de rendez-vous",
    openWhatsApp: "Envoyer la demande via WhatsApp",
    sendSms: "Envoyer un SMS",
    callClinic: "Appeler la clinique",
    copy: "Copier les détails",
    copied: "Copié",
    edit: "Modifier ma demande",
  },
  contact: {
    eyebrow: "Contact",
    title: "Réservez votre rendez-vous en moins d'une minute",
    lead: "Indiquez vos coordonnées, le jour et le soin : nous confirmons rapidement.",
    bookCta: "Prendre rendez-vous",
    callCta: "Appeler directement",
    smsCta: "SMS",
    hoursTitle: "Horaires",
  },
  map: {
    eyebrow: "Où nous trouver",
    title: "La clinique",
    lead: "Adresse confirmée à la prise de rendez-vous.",
    addressLabel: "Adresse",
    address: `${ADDRESS_FR}, Algérie`,
    directions: "Itinéraire sur Google Maps",
    closed: "Fermé",
    today: "Aujourd'hui",
    openNow: "Ouvert maintenant",
    closedNow: "Fermé actuellement",
    note: "Merci de demander un rendez-vous avant de vous déplacer.",
    iframeTitle: "Carte Google Maps de la clinique",
  },
  footer: {
    about: "Clinique dentaire : soins généraux, traitement canalaire, esthétique, orthodontie, prothèses, chirurgie buccale et dentisterie pédiatrique — sur rendez-vous.",
    links: "Liens rapides",
    contact: "Contact",
    rights: "© {year} Clinique dentaire. Tous droits réservés.",
  },
  mobileBar: { call: "Appeler", book: "Rendez-vous" },
  backToTop: "Retour en haut",
};

export const content: Record<Lang, Content> = { ar, fr };
