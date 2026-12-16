"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "+۱۵", label: "سال تجربه تخصصی" },
  { value: "۹۸٪", label: "رضایت مراجعین" },
  { value: "+۵۰۰۰", label: "لبخند طراحی‌شده" },
  { value: "۱۲", label: "متخصص بورد تخصصی" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[32px] overflow-hidden min-h-[460px] sm:min-h-[520px] flex flex-col justify-between p-6 sm:p-12 lg:p-14 shadow-xl"
        >
          {/* تصویر پس‌زمینه کلینیک + فیلتر آبی رویال */}
          <img
            src="./images/clinic-bg.jpg"
            alt="فضای داخلی دنتال استودیو هامین"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#13479E]/92 via-[#1957BE]/85 to-[#0D357A]/90 mix-blend-multiply" />
          <div className="absolute inset-0 bg-[#1652B8]/35" />

          {/* ردیف بالا: تیتر و برچسب درباره ما */}
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start gap-6">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-4xl lg:text-[40px] font-black text-white leading-[1.3]">
                تجربه‌ای فراتر از درمان؛
                <br />
                تفاوت در دنتال استودیو هامین
              </h2>
              <p className="mt-4 text-sm sm:text-base text-blue-100/90 leading-relaxed">
                ما باور داریم لبخند شما شایسته محیطی آرامش‌بخش، بدون استرس و
                مجهز به دقیق‌ترین تکنولوژی‌های دیجیتال است. تیم متخصصین ما تمام
                مراحل درمان را با ظرافت هنری و استانداردهای روز دنیا انجام
                می‌دهند.
              </p>
            </div>

            <span className="px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-bold tracking-wide shrink-0">
              درباره کلینیک
            </span>
          </div>

          {/* ردیف پایین: ۴ کارت شیشه‌ای آمار */}
          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mt-12">
            {stats.map((item, idx) => (
              <div
                key={idx}
                className="glass-blue rounded-2xl sm:rounded-3xl p-5 sm:p-6 text-right hover:bg-white/20 transition-colors"
              >
                <div className="text-3xl sm:text-4xl lg:text-[44px] font-black text-white tracking-tight">
                  {item.value}
                </div>
                <div className="mt-1.5 text-xs sm:text-sm font-medium text-blue-100">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
