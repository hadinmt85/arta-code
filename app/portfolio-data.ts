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
    id: "mahdieh",
    title: "پروژهٔ مهدیه",
    category: "در حال ساخت",
    filter: "soon",
    member: "mahdieh",
    initial: "م",
    accent: "var(--pink)",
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
