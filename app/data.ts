export interface TeamMember {
  slug: string;
  name: string;
  short: string;
  role: string;
  photo: string | null;
  initial: string;
  color: string;
  lead?: boolean;
}

export const team: TeamMember[] = [
  {
    slug: "amirreza",
    name: "امیررضا محمدی افضل",
    short: "امیررضا",
    role: "توسعه‌دهندهٔ فول‌استک، فروشگاه و ربات",
    photo: "/team/amir.jpg",
    initial: "ا",
    color: "var(--orange)",
    lead: true,
  },
  {
    slug: "hadi",
    name: "هادی نعمتی",
    short: "هادی",
    role: "توسعه‌دهندهٔ فرانت‌اند",
    photo: "/team/hadi.jpg",
    initial: "ه",
    color: "var(--blue)",
  },
  {
    slug: "asghar",
    name: "اصغر نصیری",
    short: "اصغر",
    role: "فرانت‌اند و طراحی رابط کاربری",
    photo: "/team/asghar.jpg",
    initial: "ا",
    color: "var(--yellow)",
  },
  {
    slug: "mahdieh",
    name: "مهدیه کارگر",
    short: "مهدیه",
    role: "توسعه‌دهندهٔ فرانت‌اند",
    photo: "/team/mahdieh.jpg",
    initial: "م",
    color: "var(--pink)",
  },
  {
    slug: "amin",
    name: "امین محمدزاده",
    short: "امین",
    role: "توسعه‌دهندهٔ وب",
    photo: "/team/amin.jpg",
    initial: "ا",
    color: "var(--mint)",
  },
  {
    slug: "nima",
    name: "نیما تقوی",
    short: "نیما",
    role: "فرانت‌اند و طراحی وب",
    photo: null,
    initial: "ن",
    color: "var(--lilac)",
  },
  {
    slug: "behnaz",
    name: "بهناز دیده‌ور",
    short: "بهناز",
    role: "طراح و برنامه‌نویس وب",
    photo: null,
    initial: "ب",
    color: "var(--sky)",
  },
];

export const memberBySlug: Record<string, TeamMember> = Object.fromEntries(
  team.map((m) => [m.slug, m]),
);

export const projects = [
  {
    id: "fesqely",
    title: "فسقلی‌شاپ",
    description:
      "فروشگاه اینترنتی عروسک‌های بافتنی دست‌ساز، با پرداخت آنلاین و پیامک سفارش.",
    member: "amirreza",
    image: "/work/fesqely.jpg",
    imageAlt: "نمایی از وب‌سایت فسقلی‌شاپ",
    domain: "fesqely.com",
    href: "https://fesqely.com",
  },
  {
    id: "andishearta",
    title: "اندیشه آرتا",
    description:
      "سایت شرکت مهندسی تأسیسات مکانیکی در اردبیل، با استعلام قیمت آنلاین.",
    member: "amirreza",
    image: "/work/andishearta.jpg",
    imageAlt: "نمایی از وب‌سایت اندیشه آرتا",
    domain: "آدرس عمومی بعد از انتشار",
  },
  {
    id: "kafeyar",
    title: "کافه‌یار",
    description: "منوی آنلاین کافه، فارسی و مناسب گوشی.",
    member: "hadi",
    image: "/work/kafeyar.jpg",
    imageAlt: "نمایی از منوی آنلاین کافه‌یار",
    domain: "menu-online-fawn.vercel.app",
    href: "https://menu-online-fawn.vercel.app",
  },
  {
    id: "hadistore",
    title: "هادی دیجیتال",
    description:
      "فروشگاه اینترنتی کالای دیجیتال، با حساب کاربری، سبد خرید و سفارش.",
    member: "hadi",
    image: "/work/hadistore.jpg",
    imageAlt: "نمایی از فروشگاه هادی دیجیتال",
    domain: "hadi-digital.ir",
    href: "https://hadi-digital.ir",
  },
  {
    id: "price",
    title: "مقایسهٔ قیمت گوشی",
    description:
      "ابزار آنلاین برای پیدا کردن ارزان‌ترین قیمت گوشی بین فروشگاه‌ها.",
    member: "asghar",
    image: "/work/price.jpg",
    imageAlt: "نمایی از ابزار مقایسهٔ قیمت گوشی",
    domain: "کد پروژه در گیت‌هاب",
    href: "https://github.com/asgharnasiri1990/AiProjects/tree/main/price-compare",
  },
  {
    id: "mahdieh-placeholder",
    title: "پروژهٔ مهدیه",
    description: "توضیح کوتاه پروژه",
    member: "mahdieh",
    placeholder: true,
  },
  {
    id: "amin-placeholder",
    title: "پروژهٔ امین",
    description: "توضیح کوتاه پروژه",
    member: "amin",
    placeholder: true,
  },
  {
    id: "nima-placeholder",
    title: "پروژهٔ نیما",
    description: "توضیح کوتاه پروژه",
    member: "nima",
    placeholder: true,
  },
  {
    id: "behnaz-placeholder",
    title: "پروژهٔ بهناز",
    description: "توضیح کوتاه پروژه",
    member: "behnaz",
    placeholder: true,
  },
  {
    id: "asghar-placeholder",
    title: "پروژهٔ اصغر",
    description: "توضیح کوتاه پروژه",
    member: "asghar",
    placeholder: true,
  },
];

export const values = [
  {
    icon: "user",
    title: "یک مسئول برای هر پروژه",
    text: "از اولین گفت‌وگو تا تحویل، یک نفر از تیم جواب‌گوی شماست.",
    color: "var(--orange)",
  },
  {
    icon: "users",
    title: "یک تیم پشت کار",
    text: "هر کدام از ما در کاری قوی‌تر است و در پروژه‌ها کنار هم هستیم.",
    color: "var(--blue)",
  },
  {
    icon: "pin",
    title: "نزدیک شما",
    text: "در اردبیل هستیم و می‌توانیم حضوری هم دربارهٔ پروژه حرف بزنیم.",
    color: "var(--yellow)",
  },
];

export const services = [
  { title: "سایت شرکتی و معرفی کسب‌وکار", color: "var(--orange)" },
  { title: "فروشگاه اینترنتی", color: "var(--blue)" },
  { title: "صفحهٔ فرود برای تبلیغات", color: "var(--yellow)" },
  { title: "منوی آنلاین کافه و رستوران", color: "var(--pink)" },
  { title: "ربات تلگرام", color: "var(--mint)" },
  { title: "پنل مدیریت", color: "var(--lilac)" },
  { title: "سایت وردپرسی", color: "var(--sky)" },
  { title: "طراحی رابط کاربری", color: "var(--yellow)" },
  { title: "نگهداری و میزبانی", color: "var(--orange)" },
];

export const businessTypes = [
  { title: "کافه و رستوران", example: "مثل کافه‌یار", color: "var(--pink)" },
  { title: "فروشگاه اینترنتی", example: "مثل فسقلی‌شاپ", color: "var(--orange)" },
  { title: "شرکت‌ها و خدمات", example: "مثل اندیشه آرتا", color: "var(--blue)" },
  { title: "ابزار آنلاین", example: "مثل مقایسهٔ قیمت گوشی", color: "var(--mint)" },
];

export const included = [
  "دامنه و هاست",
  "گواهی امنیتی SSL",
  "پنل مدیریت محتوا",
  "نمایش درست روی گوشی",
  "آموزش کار با پنل",
  "پشتیبانی بعد از تحویل",
];

export const steps = [
  {
    title: "گفت‌وگو و برآورد",
    text: "نیازتان را می‌شنویم و برآورد هزینه و زمان را مکتوب می‌فرستیم.",
    color: "var(--orange)",
  },
  {
    title: "طراحی",
    text: "طرح صفحه‌ها را می‌بینید و تا تأیید شما اصلاح می‌کنیم.",
    color: "var(--blue)",
  },
  {
    title: "ساخت",
    text: "سایت را می‌سازیم و نسخهٔ آزمایشی را برای بررسی در اختیارتان می‌گذاریم.",
    color: "var(--yellow)",
  },
  {
    title: "راه‌اندازی و آموزش",
    text: "سایت روی دامنهٔ شما بالا می‌آید و کار با پنل را یاد می‌گیرید. بعد از آن هم پشتیبانی داریم.",
    color: "var(--mint)",
  },
];

export const faqs = [
  {
    question: "هزینهٔ ساخت سایت چقدر است؟",
    answer:
      "قیمت ثابت نداریم، چون هر کسب‌وکار نیاز متفاوتی دارد. بعد از یک گفت‌وگوی کوتاه برآورد مکتوب می‌فرستیم.",
  },
  {
    question: "ساخت سایت چقدر طول می‌کشد؟",
    answer:
      "بستگی به نوع پروژه دارد؛ یک سایت شرکتی معمولاً چند هفته و فروشگاه اینترنتی بیشتر طول می‌کشد. زمان دقیق را همراه برآورد مکتوب اعلام می‌کنیم.",
  },
  {
    question: "پرداخت چطور انجام می‌شود؟",
    answer:
      "پرداخت مرحله‌ای است؛ بخشی در شروع کار و باقی در مراحل تحویل. جزئیات را قبل از شروع مکتوب می‌کنیم.",
  },
  {
    question: "خودم می‌توانم محتوای سایت را تغییر دهم؟",
    answer: "بله. پنل مدیریت و آموزش کار با آن جزو تحویل است.",
  },
  {
    question: "دامنه و کد سایت مال کیست؟",
    answer:
      "دامنه به نام خودتان ثبت می‌شود و کد و دسترسی‌ها بعد از تسویه به شما تحویل داده می‌شود.",
  },
];

export const navItems = [
  { label: "درباره ما", href: "/#about" },
  { label: "نمونه‌کارها", href: "/#work" },
  { label: "تیم", href: "/#team" },
  { label: "خدمات", href: "/#services" },
  { label: "سؤالات", href: "/#faq" },
];
