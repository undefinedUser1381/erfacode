"use client"

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto mt-5 flex h-16 w-[92%] max-w-7xl items-center justify-between rounded-2xl px-6 backdrop-blur-xl transition-all duration-500 ${
          isScrolled
            ? "border border-white/20 bg-white/70 shadow-2xl shadow-primary/10"
            : "border border-white/10 bg-white/40 shadow-2xl shadow-primary/5"
        }`}
      >
        <Link href="/" className="group flex items-center gap-2 text-xl font-black tracking-tight">
          <span className="relative">
            <span className="bg-linear-to-r from-primary to-violet-400 bg-clip-text text-transparent transition duration-300 group-hover:from-violet-400 group-hover:to-primary">
              Erfa
            </span>
            <span className="text-gray-800 transition duration-300 group-hover:text-gray-900">Code</span>
            <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-linear-to-r from-primary to-violet-400 transition-all duration-300 group-hover:w-full" />
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink href="/faq">سوالات متداول</NavLink>
          <NavLink href="/benefits">مزایای دوره</NavLink>
          <NavLink href="/good-to-know">فلسفه دوره چیه </NavLink>
          <NavLink href="/about-me">من کیم ؟</NavLink>
          <NavLink href="/contact-me">ارتباط با من</NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <button className="hidden rounded-lg p-2 text-gray-600 transition hover:bg-black/5 hover:text-gray-900 lg:block">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          <Link
            href="/contact-me"
            className="group relative overflow-hidden rounded-xl bg-linear-to-r from-primary to-violet-500 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(139,92,246,.45)]"
          >
            <span className="relative">شروع یادگیری</span>
          </Link>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="relative flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-gray-300/30 bg-white/50 transition hover:bg-black/5 md:hidden"
          >
            <span
              className={`h-0.5 w-6 rounded-full bg-gray-800 transition-all duration-300 ${
                isMenuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 rounded-full bg-gray-800 transition-all duration-300 ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 rounded-full bg-gray-800 transition-all duration-300 ${
                isMenuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </div>

      <div
        className={`mx-auto mt-2 w-[92%] max-w-7xl overflow-hidden rounded-2xl backdrop-blur-xl transition-all duration-500 ${
          isMenuOpen
            ? "max-h-125 border border-white/20 bg-white opacity-100"
            : "max-h-0 border-0 bg-white/20 opacity-0"
        }`}
      >
        <nav className="flex flex-col space-y-1 p-4">
          <MobileNavLink href="/faq" onClick={() => setIsMenuOpen(false)}>
            سوالات متداول
          </MobileNavLink>
          <MobileNavLink href="/benefits" onClick={() => setIsMenuOpen(false)}>
            مزایای دوره
          </MobileNavLink>
          <MobileNavLink href="/good-to-know" onClick={() => setIsMenuOpen(false)}>
            فلسفه دوره چیه 
          </MobileNavLink>
          <MobileNavLink href="/about-me" onClick={() => setIsMenuOpen(false)}>
            درباره من
          </MobileNavLink>
          <MobileNavLink href="/contact-me" onClick={() => setIsMenuOpen(false)}>
            ارتباط با من
          </MobileNavLink>

          <div className="my-2 h-px bg-linear-to-r from-transparent via-gray-300/50 to-transparent" />

          <Link
            href="/courses"
            onClick={() => setIsMenuOpen(false)}
            className="rounded-xl bg-linear-to-r from-primary to-violet-500 px-5 py-3 text-center text-sm font-semibold text-white transition hover:scale-105 hover:shadow-[0_0_30px_rgba(139,92,246,.3)]"
          >
            شروع یادگیری 🚀
          </Link>
        </nav>
      </div>
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group relative rounded-lg px-3 py-1.5 text-sm font-medium text-gray-700 transition duration-300 hover:bg-black/5 hover:text-gray-900"
    >
      {children}
      <span className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 bg-linear-to-r from-primary to-violet-400 transition-all duration-300 group-hover:w-full" />
    </Link>
  );
}

function MobileNavLink({ href, onClick, children }: { href: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-black/5 hover:text-gray-900"
    >
      {children}
    </Link>
  );
}