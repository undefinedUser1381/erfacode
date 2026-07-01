import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import Header from "./components/modules/Header";
import Footer from "./components/modules/Footer";

const iranYekan = localFont({
  src: "../../public/font/YekanBakhFaNum-VF.woff2",
  variable: "--font-yekan",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ErfaCode | آموزش برنامه‌نویسی وب از صفر",
    template: "%s | ErfaCode",
  },
  description:
    "ErfaCode مرجع آموزش برنامه‌نویسی وب. یادگیری HTML، CSS و JavaScript به صورت مفهومی و پروژه‌محور با دوره «وب از صفر».",
  icons: {
    icon: "/images/hero.png",
    shortcut: "/images/hero.png",
    apple: "/images/hero.png",
  },
  keywords: [
    "ErfaCode",
    "وب از صفر",
    "آموزش HTML",
    "آموزش CSS",
    "آموزش JavaScript",
    "آموزش برنامه نویسی",
    "Front-End",
    "Next.js",
  ],
  authors: [{ name: "Erfan" }],
  creator: "ErfaCode",
  publisher: "ErfaCode",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html dir="rtl" className={`${iranYekan.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}