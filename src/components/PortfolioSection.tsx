"use client";

import { useState } from "react";
import { ChevronRight, ChevronLeft, CheckCircle2 } from "lucide-react";
import { smileCases } from "@/data/dentalData";
import BeforeAfterSlider from "./BeforeAfterSlider";

const persianDigits = ["۰۱", "۰۲", "۰۳", "۰۴"];

export default function PortfolioSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentCase = smileCases[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? smileCases.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === smileCases.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="portfolio"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white/60 border-y border-blue-100/60"
    >
      <div className="max-w-7xl mx-auto">
        {/* هدر بخش نمونه کارها */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block text-xs font-extrabold tracking-wider text-[#1652B8] mb-3">
            نمونه کارها و نتایج درمان
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#0B2545] leading-tight">
            لبخندهای واقعی، تغییرات ماندگار
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#0B2545]/70 leading-relaxed">
            خط وسط تصویر را با موس یا انگشت جابه‌جا کنید تا تفاوت دقیق قبل و بعد
            از اصلاح طرح لبخند مراجعین ما را ببینید.
          </p>
        </div>

        {/* تب‌های دسته‌بندی درمان */}
        <div className="mt-10 flex items-center justify-start sm:justify-center gap-2 sm:gap-8 overflow-x-auto pb-2 border-b border-slate-200/80">
          {smileCases.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`relative pb-3.5 px-3 text-sm sm:text-base font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? "text-[#1652B8]"
                    : "text-[#0B2545]/60 hover:text-[#0B2545]"
                }`}
              >
                {item.category}
                {isActive && (
                  <span className="absolute bottom-0 inset-x-0 h-[3px] rounded-full bg-[#1652B8]" />
                )}
              </button>
            );
          })}
        </div>

        {/* گرید سه‌ستونه نمونه کار */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-center">
          {/* ستون راست: داستان بیمار و اقدامات انجام‌شده */}
          <div className="lg:col-span-4 text-right space-y-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#0B2545] leading-snug">
                {currentCase.patientTitle}
              </h3>
              <p className="mt-4 text-sm text-[#0B2545]/75 leading-relaxed text-justify">
                {currentCase.story}
              </p>
            </div>

            <div className="pt-2">
              <h4 className="text-base font-extrabold text-[#0B2545] mb-3.5">
                اقدامات انجام‌شده:
              </h4>
              <ul className="space-y-3">
                {currentCase.procedures.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0B2545]/80 font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#1652B8] shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ستون میانی: اسلایدر تعاملی قبل و بعد */}
          <div className="lg:col-span-4">
            <BeforeAfterSlider
              key={currentCase.id}
              beforeImage={currentCase.beforeImage}
              afterImage={currentCase.afterImage}
              alt={currentCase.patientTitle}
            />
          </div>

          {/* ستون چپ: عکس لبخند نهایی مراجع و دکمه‌های ورق زدن */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full space-y-5">
            <div>
              <div className="rounded-[26px] overflow-hidden aspect-[4/3] bg-[#DCEAF7] shadow-md border border-blue-100">
                <img
                  src={currentCase.patientImage}
                  alt={currentCase.patientTitle}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <p className="mt-3.5 text-xs sm:text-sm text-[#0B2545]/75 leading-relaxed text-right">
                {currentCase.caption}
              </p>
            </div>

            {/* کنترل‌های پیمایش پرونده‌ها */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={handlePrev}
                aria-label="پرونده قبلی"
                className="w-10 h-10 rounded-full border border-blue-200 bg-white hover:bg-blue-50 text-[#1652B8] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <span className="text-sm font-extrabold text-[#1652B8] tracking-wider px-1">
                {persianDigits[activeIndex]} / ۰۴
              </span>

              <button
                onClick={handleNext}
                aria-label="پرونده بعدی"
                className="w-10 h-10 rounded-full border border-blue-200 bg-white hover:bg-blue-50 text-[#1652B8] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}