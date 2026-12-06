import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "@fontsource/vazirmatn/700.css";
import "@fontsource/vazirmatn/800.css";
import "@fontsource/vazirmatn/900.css";
import "@fontsource/lalezar/400.css";
import "./globals.css";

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
  themeColor: "#f4ead8",
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <a className="skip-link" href="#main">
          رفتن به محتوای اصلی
        </a>
        {children}
      </body>
    </html>
  );
}
