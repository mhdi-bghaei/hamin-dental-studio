"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpLeft, Calendar, Sparkles } from "lucide-react";
import { dentalServices } from "@/data/dentalData";

export default function ServicesSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileActiveId, setMobileActiveId] = useState<string>("composite");

  return (
    <section id="services" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* هدر بخش خدمات */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block text-xs font-extrabold tracking-wider text-[#1652B8] uppercase mb-3">
            خدمات تخصصی کلینیک
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#0B2545] leading-tight">
            مراقبت تخصصی برای درخشش هر لبخند
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#0B2545]/70 leading-relaxed">
            مجموعه‌ای کامل از درمان‌های نوین زیبایی و ترمیمی؛ طراحی‌شده متناسب با
            سلامت، اعتمادبه‌نفس و زیبایی طبیعی چهره شما.
          </p>
        </div>

        {/* نمای دسکتاپ: کارت‌های کشویی با Hover موس */}
        <div
          className="hidden lg:flex items-stretch gap-4 h-[430px]"
          onMouseLeave={() => setHoveredId(null)}
        >
          {dentalServices.map((service) => {
            const isExpanded = hoveredId === service.id;

            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredId(service.id)}
                className={`relative rounded-[28px] overflow-hidden bg-[#1954B8] cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-lg shadow-blue-950/10 border border-blue-400/20 ${
                  isExpanded ? "flex-[2.45]" : "flex-1"
                }`}
              >
                {/* تصویر سه‌بعدیپس‌زمینه */}
                <div
                  className={`absolute inset-y-0 right-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isExpanded ? "w-[46%]" : "w-full"
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-center select-none pointer-events-none"
                  />
                  {/* گرادیان ملایم پایین تصویر برای خوانایی عنوان */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D357A]/80 via-transparent to-transparent" />
                </div>

                {/* عنوان خدمت (همیشه در پایین کارت دیده می‌شود) */}
                <div
                  className={`absolute bottom-6 right-6 z-20 transition-all duration-500 ${
                    isExpanded ? "left-auto" : "left-6 text-center"
                  }`}
                >
                  <h3 className="text-xl font-extrabold text-white tracking-tight drop-shadow-sm">
                    {service.title}
                  </h3>
                </div>

                {/* بخش توضیحات تکمیلی هنگام Hover */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.35, delay: 0.08 }}
                      className="absolute inset-y-0 left-0 w-[54%] p-7 flex flex-col justify-between z-20 bg-gradient-to-l from-[#1954B8]/95 via-[#174EB0] to-[#124196]"
                    >
                      {/* ردیف بالا: شعار خدمت و دکمه فلش */}
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-lg font-bold text-white leading-snug">
                          {service.tagline}
                        </p>
                        <a
                          href="#booking"
                          title={`رزرو نوبت ${service.title}`}
                          className="w-10 h-10 rounded-full bg-white/15 hover:bg-white hover:text-[#1652B8] border border-white/25 text-white flex items-center justify-center shrink-0 transition-colors"
                        >
                          <ArrowUpLeft className="w-5 h-5" />
                        </a>
                      </div>

                      {/* ردیف پایین: توضیحات کامل و تگ مزیت */}
                      <div className="space-y-4">
                        <p className="text-xs xl:text-sm text-blue-50/90 leading-relaxed text-justify">
                          {service.description}
                        </p>
                        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/12 border border-white/20 text-[11px] font-semibold text-white">
                          <Sparkles className="w-3.5 h-3.5 text-sky-300" />
                          <span>{service.highlight}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* نمای موبایل و تبلت: کارت‌های تعاملی با کلیک */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
          {dentalServices.map((service) => {
            const isOpen = mobileActiveId === service.id;

            return (
              <div
                key={service.id}
                onClick={() => setMobileActiveId(service.id)}
                className="rounded-3xl overflow-hidden bg-[#1954B8] text-white shadow-md border border-blue-400/20 cursor-pointer"
              >
                <div className="relative h-52 w-full">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D357A] via-transparent to-transparent" />
                  <div className="absolute bottom-4 right-5 left-5 flex items-center justify-between">
                    <h3 className="text-lg font-extrabold">{service.title}</h3>
                    <span className="text-xs bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                      {isOpen ? "مشاهده جزئیات" : "توضیحات بیشتر"}
                    </span>
                  </div>
                </div>

                {isOpen && (
                  <div className="p-5 pt-2 space-y-3 bg-[#1447A1]">
                    <p className="text-sm font-bold text-sky-200">
                      {service.tagline}
                    </p>
                    <p className="text-xs text-blue-50/90 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="pt-1 flex items-center justify-between">
                      <span className="text-[11px] text-blue-200">
                        {service.highlight}
                      </span>
                      <a
                        href="#booking"
                        className="inline-flex items-center gap-1 text-xs font-bold bg-white text-[#1652B8] px-3.5 py-1.5 rounded-full"
                      >
                        <span>نوبت‌دهی</span>
                        <ArrowUpLeft className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* دکمه رزرو نوبت زیر کارت‌ها */}
        <div className="mt-12 text-center">
          <a
            href="#booking"
            className="btn-royal px-8 py-4 rounded-full text-white font-bold text-sm sm:text-base inline-flex items-center gap-2.5"
          >
            <Calendar className="w-4 h-4" />
            <span>رزرو نوبت مشاوره تخصصی</span>
          </a>
        </div>
      </div>
    </section>
  );
}