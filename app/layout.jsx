import "@fontsource/vazirmatn/300.css";
import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "@fontsource/vazirmatn/700.css";
import "@fontsource/vazirmatn/800.css";
import "@fontsource/vazirmatn/900.css";
import "@fontsource/noto-kufi-arabic/300.css";
import "@fontsource/noto-kufi-arabic/400.css";
import "@fontsource/noto-kufi-arabic/500.css";
import "@fontsource/noto-kufi-arabic/700.css";
import "@fontsource/noto-kufi-arabic/900.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";
import "./globals.css";
import ScrollProgress from "./components/scroll-progress";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Arta Code — تیم طراحی و برنامه‌نویسی وب در اردبیل",
    template: "%s — Arta Code",
  },
  description:
    "سایت شرکتی، فروشگاه اینترنتی، منوی آنلاین و ربات تلگرام برای کسب‌وکارها می‌سازیم. تیم هفت‌نفرهٔ طراحی و برنامه‌نویسی وب در اردبیل.",
  keywords: [
    "Arta Code",
    "ارتا کد",
    "طراحی سایت اردبیل",
    "برنامه‌نویسی وب",
    "تیم طراحی وب",
    "فروشگاه اینترنتی",
    "ربات تلگرام",
  ],
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "Arta Code",
    title: "Arta Code — تیم طراحی و برنامه‌نویسی وب در اردبیل",
    description:
      "سایت شرکتی، فروشگاه اینترنتی، منوی آنلاین و ربات تلگرام برای کسب‌وکارها می‌سازیم.",
    images: ["/work/fesqely.jpg"],
  },
};

export const viewport = {
  themeColor: "#06070d",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <a className="skip-link" href="#main">
          رفتن به محتوای اصلی
        </a>

        <div className="aurora-bg" aria-hidden="true">
          <span className="aurora-blob aurora-blob--1" />
          <span className="aurora-blob aurora-blob--2" />
          <span className="aurora-blob aurora-blob--3" />
        </div>
        <div className="noise-layer" aria-hidden="true" />
        <ScrollProgress />
        <div className="page-intro" aria-hidden="true">
          <span>ARTA CODE</span>
          <small>DIGITAL EXPERIENCES / ARDEBIL</small>
        </div>

        {children}
      </body>
    </html>
  );
}
