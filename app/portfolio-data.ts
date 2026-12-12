export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  filter: string;
  member: string;
  image?: string;
  alt?: string;
  href?: string;
  initial?: string;
  accent?: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "fesqely",
    title: "فسقلی‌شاپ",
    category: "فروشگاه اینترنتی",
    filter: "shop",
    member: "amirreza",
    image: "/work/fesqely.jpg",
    alt: "نمونه‌کار فسقلی‌شاپ",
    href: "https://fesqely.com",
  },
  {
    id: "kafeyar",
    title: "کافه‌یار",
    category: "منوی آنلاین",
    filter: "menu",
    member: "hadi",
    image: "/work/kafeyar.jpg",
    alt: "نمونه‌کار کافه‌یار",
    href: "https://menu-online-fawn.vercel.app",
  },
  {
    id: "hadistore",
    title: "هادی دیجیتال",
    category: "فروشگاه اینترنتی",
    filter: "shop",
    member: "hadi",
    image: "/work/hadistore.jpg",
    alt: "نمونه‌کار هادی دیجیتال",
    href: "https://hadi-digital.ir",
  },
  {
    id: "andishearta",
    title: "اندیشه آرتا",
    category: "سایت شرکتی",
    filter: "corporate",
    member: "amirreza",
    image: "/work/andishearta.jpg",
    alt: "نمونه‌کار اندیشه آرتا",
  },
  {
    id: "price",
    title: "مقایسهٔ قیمت گوشی",
    category: "ابزار آنلاین",
    filter: "tool",
    member: "asghar",
    image: "/work/price.jpg",
    alt: "نمونه‌کار مقایسهٔ قیمت گوشی",
    href: "https://github.com/asgharnasiri1990/AiProjects/tree/main/price-compare",
  },
  {
    id: "mahdiehkargar",
    title: "مهدیه کارگر",
    category: "سایت شخصی",
    filter: "personal",
    member: "mahdieh",
    image: "/work/mahdiehkargar.jpg",
    alt: "نمونه‌کار سایت شخصی مهدیه کارگر",
    href: "https://mahdiehkargar.ir",
  },
  {
    id: "lilou",
    title: "LILOU GALLERY",
    category: "فروشگاه پوشاک",
    filter: "shop",
    member: "mahdieh",
    image: "/work/lilou-gallery.jpg",
    alt: "نمونه‌کار فروشگاه LILOU GALLERY",
    href: "https://lilou-gallery.vercel.app/",
  },
  {
    id: "clinic",
    title: "کلینیک لبخند",
    category: "سایت کلینیک",
    filter: "clinic",
    member: "mahdieh",
    image: "/work/clinic-nine-chi.jpg",
    alt: "نمونه‌کار سایت کلینیک دندان‌پزشکی لبخند",
    href: "https://clinic-nine-chi.vercel.app/",
  },
  {
    id: "amin",
    title: "پروژهٔ امین",
    category: "در حال ساخت",
    filter: "soon",
    member: "amin",
    initial: "ا",
    accent: "var(--mint)",
  },
  {
    id: "behnaz",
    title: "پروژهٔ بهناز",
    category: "در حال ساخت",
    filter: "soon",
    member: "behnaz",
    initial: "ب",
    accent: "var(--sky)",
  },
];
