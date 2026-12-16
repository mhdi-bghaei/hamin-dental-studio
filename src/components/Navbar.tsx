"use client";

import { useState, useEffect } from "react";
import { Menu, X, Calendar } from "lucide-react";

const navLinks = [
  { label: "درباره کلینیک", href: "#about" },
  { label: "خدمات", href: "#services" },
  { label: "متخصصین", href: "#specialists" },
  { label: "نمونه کارها", href: "#portfolio" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-white/80 backdrop-blur-xl shadow-sm border-b border-blue-100/60"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* لوگو و نام برند */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#2B7FFF] to-[#0D3B8E] flex items-center justify-center shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-6 h-6 text-white"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 5.5c-1.8-1.5-4.8-1.5-6.2.6-1.4 2.1-.8 5.2.3 7.6.9 2 1.4 4.8 2.7 4.8 1.1 0 1.4-2.4 3.2-2.4s2.1 2.4 3.2 2.4c1.3 0 1.8-2.8 2.7-4.8 1.1-2.4 1.7-5.5.3-7.6-1.4-2.1-4.4-2.1-6.2-.6z"
              />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-base sm:text-lg tracking-tight text-[#0B2545]">
              دنتال استودیو هامین
            </span>
            <span className="text-[11px] text-[#1652B8] font-medium">
              زیبایی و ایمپلنت دیجیتال
            </span>
          </div>
        </a>

        {/* منوی دسکتاپ */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#0B2545]/80 hover:text-[#1652B8] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* دکمه دریافت نوبت */}
        <div className="hidden md:flex items-center">
          <a
            href="#booking"
            className="px-5 py-2.5 rounded-full text-sm font-semibold text-[#0B2545] bg-white border border-blue-100 hover:border-[#1652B8] hover:text-[#1652B8] shadow-sm transition-all flex items-center gap-2"
          >
            <Calendar className="w-4 h-4 text-[#1652B8]" />
            <span>دریافت نوبت</span>
          </a>
        </div>

        {/* دکمه منوی موبایل */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl text-[#0B2545] hover:bg-blue-50 transition-colors"
          aria-label="باز کردن منو"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* منوی کشویی موبایل */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 mx-4 p-5 rounded-3xl bg-white/95 backdrop-blur-xl shadow-xl border border-blue-100 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-[#0B2545] py-1.5 border-b border-slate-100 last:border-none"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setMobileMenuOpen(false)}
            className="btn-royal text-white text-center py-3 rounded-full font-semibold text-sm flex items-center justify-center gap-2 mt-1"
          >
            <Calendar className="w-4 h-4" />
            <span>رزرو نوبت ویزیت</span>
          </a>
        </div>
      )}
    </header>
  );
}