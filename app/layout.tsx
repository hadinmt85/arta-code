import type { ReactNode } from "react";
import CursorSpotlight from "./components/cursor-spotlight";
import DnaScrollRail from "./components/dna-scroll-rail";
import "@fontsource/vazirmatn/300.css";
import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "@fontsource/vazirmatn/700.css";
import "@fontsource/vazirmatn/800.css";
import "@fontsource/vazirmatn/900.css";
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
    "آرتا کد",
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
    images: ["/images/hero-arta2.png"],
  },
};

export const viewport = {
  themeColor: "#050c20",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <a className="skip-link" href="#top">
          رفتن به محتوای اصلی
        </a>
        <CursorSpotlight />
        <DnaScrollRail />
        {children}
      </body>
    </html>
  );
}
