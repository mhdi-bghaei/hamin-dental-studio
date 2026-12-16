"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { specialists } from "@/data/dentalData";

export default function SpecialistsSection() {
  return (
    <section id="specialists" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* ستون راست: معرفی تیم پزشکی */}
          <div className="lg:col-span-4 text-right lg:sticky lg:top-28">
            <span className="inline-block text-xs font-extrabold tracking-wider text-[#1652B8] mb-3">
              تیم متخصصین
            </span>

            <h2 className="text-3xl sm:text-4xl font-black text-[#0B2545] leading-[1.3]">
              متخصصان و هنرمندان پشت لبخند شما
            </h2>

            {/* آواتارهای کوچک اعتمادساز */}
            <div className="flex items-center gap-3 mt-5">
              <div className="flex -space-x-2.5 space-x-reverse">
                {specialists.map((doc) => (
                  <img
                    key={doc.id}
                    src={doc.image}
                    alt={doc.name}
                    className="w-9 h-9 rounded-full object-cover object-top ring-2 ring-white bg-slate-100"
                  />
                ))}
                <span className="w-9 h-9 rounded-full bg-[#1652B8] text-white text-xs font-bold flex items-center justify-center ring-2 ring-white">
                  +۹
                </span>
              </div>
              <span className="text-xs font-semibold text-[#0B2545]/70">
                دارای بورد تخصصی کشوری
              </span>
            </div>

            <p className="mt-5 text-sm sm:text-base text-[#0B2545]/70 leading-relaxed">
              تیم درمانی دنتال استودیو هامین ترکیبی از دقت علمی، تجربه بالینی و
              ظرافت هنری را در هر درمان به کار می‌گیرد تا لبخندی سالم و متناسب با
              چهره شما خلق شود.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-blue-100 text-xs font-bold text-[#1652B8] shadow-sm">
              <ShieldCheck className="w-4 h-4" />
              <span>تضمین اصالت متریال و گارانتی کتبی درمان</span>
            </div>
          </div>

          {/* ستون چپ: ۳ کارت متخصصین با قاب آبی */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {specialists.map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-[26px] bg-[#1954B8] p-3 text-white shadow-lg shadow-blue-950/10 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                {/* تصویر پزشک داخل قاب سفید */}
                <div className="relative rounded-[20px] bg-[#F4F6F9] overflow-hidden aspect-[3/4]">
                  <span className="absolute top-3 right-3 left-3 z-10 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-sm text-[#0B2545] text-[11px] font-bold text-center shadow-sm">
                    {doctor.specialty}
                  </span>
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* مشخصات پزشک */}
                <div className="px-2 pt-4 pb-2 text-right">
                  <h3 className="text-lg font-extrabold text-white">
                    {doctor.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-blue-100/90 leading-relaxed line-clamp-3">
                    {doctor.bio}
                  </p>
                  <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-[11px] text-blue-200 font-medium">
                    <span>{doctor.experience}</span>
                    <span className="bg-white/10 px-2 py-0.5 rounded-md text-white">
                      {doctor.medicalCode}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}