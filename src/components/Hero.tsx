"use client";

import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-28 pb-12 sm:pt-32 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-[32px] bg-gradient-to-b from-white via-[#F9FBFF] to-[#EEF5FF] border border-blue-100/80 shadow-[0_20px_60px_-20px_rgba(11,37,69,0.08)] px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 overflow-hidden">
          {/* هاله نوری ظریف پس‌زمینه */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-sky-300/15 rounded-full blur-3xl pointer-events-none" />

          {/* تایپوگرافی محو پس‌زمینه مشابه طرح اصلی */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute bottom-6 inset-x-0 text-center text-[92px] font-black tracking-tight text-[#1652B8]/[0.04] select-none pointer-events-none whitespace-nowrap"
          >
            دنتال استودیو هامین • لبخند ماندگار
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
            {/* ستون راست: تیتر اصلی و توضیحات */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="lg:col-span-5 text-right lg:self-start"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-[#1652B8] text-xs font-bold mb-5">
                <span className="w-2 h-2 rounded-full bg-[#2B7FFF] animate-pulse" />
                طراحی لبخند دیجیتال در تهران
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#0B2545] leading-[1.28] tracking-tight">
                همه لبخندها نیاز به اصلاح ندارند؛{" "}
                <span className="text-[#1652B8]">
                  برخی به یک نگاه هنری نیاز دارند
                </span>
              </h1>

              <p className="mt-5 text-sm sm:text-base text-[#0B2545]/75 leading-relaxed max-w-md">
                ما در دنتال استودیو هامین با بهره‌گیری از اسکنرهای سه‌بعدی و
                متریال‌های سوئیسی، لبخندی طبیعی، متناسب با چهره و ماندگار برای
                شما خلق می‌کنیم.
              </p>
            </motion.div>

            {/* ستون میانی: دندان سه‌بعدی شیشه‌ای */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-4 flex justify-center items-center my-2 lg:my-0"
            >
              <motion.img
                src="./images/hero-tooth.png"
                alt="طراحی سه‌بعدی دندان شیشه‌ای دنتال استودیو هامین"
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-64 sm:w-80 lg:w-[370px] h-auto object-contain mix-blend-multiply select-none pointer-events-none drop-shadow-2xl"
              />
            </motion.div>

            {/* ستون چپ: شعار مکمل و دکمه رزرو ویزیت */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15, ease: "easeOut" }}
              className="lg:col-span-3 flex flex-col items-start lg:items-start lg:self-end text-right lg:pt-28"
            >
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] leading-snug">
                مراقبت لوکس،
                <br />
                کاملاً اختصاصی برای شما
              </h2>

              <a
                href="#booking"
                className="btn-royal mt-6 px-7 py-3.5 rounded-full text-white font-bold text-sm sm:text-base inline-flex items-center gap-2.5"
              >
                <Calendar className="w-4 h-4" />
                <span>رزرو نوبت مشاوره</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
