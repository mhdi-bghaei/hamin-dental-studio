"use client";

import {
  useState,
  useMemo,
  useEffect,
  useSyncExternalStore,
  FormEvent,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  ChevronDown,
  CheckCircle2,
  X,
  Clock,
  Send,
  AlertCircle,
} from "lucide-react";
import { dentalServices } from "@/data/dentalData";

interface DayOption {
  value: string;
  label: string;
}

interface BookingReceipt {
  code: string;
  fullName: string;
  phone: string;
  service: string;
  dateLabel: string;
  shift: string;
}

const emptySubscribe = () => () => {};

function normalizeDigits(input: string): string {
  return input
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

function getUpcomingPersianDays(count = 6): DayOption[] {
  const days: DayOption[] = [];
  const labelFormatter = new Intl.DateTimeFormat("fa-IR", {
    timeZone: "Asia/Tehran",
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const weekdayFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Tehran",
    weekday: "short",
  });

  const cursor = new Date();
  let added = 0;

  while (added < count) {
    cursor.setDate(cursor.getDate() + 1);
    const weekday = weekdayFormatter.format(cursor);
    if (weekday === "Fri") continue;

    const label = labelFormatter.format(cursor);
    days.push({
      value: cursor.toISOString().split("T")[0],
      label,
    });
    added += 1;
  }

  return days;
}

const shifts = [
  { id: "morning", label: "شیفت صبح", time: "۹:۰۰ تا ۱۳:۰۰" },
  { id: "evening", label: "شیفت عصر", time: "۱۴:۰۰ تا ۲۰:۰۰" },
];

export default function BookingSection() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const availableDays = useMemo(
    () => (isClient ? getUpcomingPersianDays(6) : []),
    [isClient],
  );

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedService, setSelectedService] = useState(
    dentalServices[0]?.title ?? "",
  );
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedShift, setSelectedShift] = useState(shifts[0].id);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const effectiveDate = selectedDate || availableDays[0]?.value || "";

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setReceipt(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    const cleanName = fullName.trim();
    const cleanPhone = normalizeDigits(phone).replace(/\D/g, "");

    if (cleanName.length < 3) {
      newErrors.fullName = "لطفاً نام و نام خانوادگی خود را کامل وارد کنید.";
    }
    if (!/^09\d{9}$/.test(cleanPhone)) {
      newErrors.phone = "شماره موبایل معتبر ۱۱ رقمی (شروع با 09) وارد کنید.";
    }
    if (!selectedService) {
      newErrors.service = "لطفاً نوع خدمت مورد نظر را انتخاب کنید.";
    }
    if (!effectiveDate) {
      newErrors.date = "لطفاً روز مراجعه را انتخاب کنید.";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const dateObj = availableDays.find((d) => d.value === effectiveDate);
      const shiftObj = shifts.find((s) => s.id === selectedShift) ?? shifts[0];
      const randomCode = `HM-${Math.floor(1000 + Math.random() * 9000)}`;

      setReceipt({
        code: randomCode,
        fullName: cleanName,
        phone: cleanPhone,
        service: selectedService,
        dateLabel: dateObj?.label ?? "نزدیک‌ترین روز کاری",
        shift: `${shiftObj.label} (${shiftObj.time})`,
      });

      setIsSubmitting(false);
      setFullName("");
      setPhone("");
      setErrors({});
    }, 650);
  };

  return (
    <section
      id="booking"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-[#F6F9FC] via-white to-[#EEF5FF]"
    >
      {/* هاله نوری ظریف مرکز فرم */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] bg-blue-300/12 rounded-full blur-3xl pointer-events-none" />

      {/* الاینر سه‌بعدی تزئینی سمت راست */}
      <motion.img
        src="./images/booking-aligner.png"
        alt="الاینر شفاف تزئینی"
        animate={{ y: [0, -10, 0], rotate: [-4, -1, -4] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:block absolute -top-6 -right-12 lg:right-4 w-52 lg:w-64 h-auto object-contain mix-blend-multiply opacity-90 select-none pointer-events-none"
      />

      {/* دندان سه‌بعدی تزئینی سمت چپ */}
      <motion.img
        src="./images/hero-tooth.png"
        alt="دندان شیشه‌ای تزئینی"
        animate={{ y: [0, 12, 0], rotate: [3, 6, 3] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:block absolute bottom-4 -left-14 lg:left-6 w-52 lg:w-64 h-auto object-contain mix-blend-multiply opacity-90 select-none pointer-events-none"
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* تیتر بخش نوبت‌دهی */}
        <div className="text-center mb-12 sm:mb-14">
          <span className="inline-block text-xs font-extrabold tracking-wider text-[#1652B8] mb-3">
            رزرو آنلاین ویزیت و مشاوره
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#0B2545] leading-tight">
            لبخند بعدی شما از همین‌جا شروع می‌شود
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#0B2545]/70 leading-relaxed max-w-lg mx-auto">
            نوع درمان، روز مراجعه و شماره تماس خود را وارد کنید؛ تیم پذیرش دنتال
            استودیو هامین برای هماهنگی نهایی با شما تماس می‌گیرد.
          </p>
        </div>

        {/* فرم مینیمال خطی */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="glass-panel rounded-[32px] p-6 sm:p-10 lg:p-12 shadow-[0_20px_50px_-20px_rgba(11,37,69,0.1)]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            {/* نام و نام خانوادگی */}
            <div className="text-right">
              <label
                htmlFor="fullName"
                className="block text-xs font-bold text-[#1652B8] mb-2"
              >
                نام و نام خانوادگی
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName)
                    setErrors((p) => ({ ...p, fullName: "" }));
                }}
                placeholder="مثال: سارا محمدی"
                aria-invalid={Boolean(errors.fullName)}
                className={`w-full bg-transparent pb-3 border-b-2 text-sm sm:text-base text-[#0B2545] placeholder:text-[#0B2545]/35 outline-none transition-colors ${
                  errors.fullName
                    ? "border-rose-500"
                    : "border-slate-200 focus:border-[#1652B8]"
                }`}
              />
              {errors.fullName && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.fullName}</span>
                </p>
              )}
            </div>

            {/* شماره موبایل */}
            <div className="text-right">
              <label
                htmlFor="phone"
                className="block text-xs font-bold text-[#1652B8] mb-2"
              >
                شماره موبایل
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                dir="ltr"
                autoComplete="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((p) => ({ ...p, phone: "" }));
                }}
                placeholder="09123456789"
                aria-invalid={Boolean(errors.phone)}
                className={`w-full bg-transparent pb-3 border-b-2 text-sm sm:text-base text-right text-[#0B2545] placeholder:text-[#0B2545]/35 outline-none transition-colors ${
                  errors.phone
                    ? "border-rose-500"
                    : "border-slate-200 focus:border-[#1652B8]"
                }`}
              />
              {errors.phone && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>

            {/* انتخاب خدمت */}
            <div className="text-right relative">
              <label
                htmlFor="service"
                className="block text-xs font-bold text-[#1652B8] mb-2"
              >
                نوع خدمت درخواستی
              </label>
              <div className="relative">
                <select
                  id="service"
                  name="service"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full appearance-none bg-transparent pb-3 pl-8 border-b-2 border-slate-200 focus:border-[#1652B8] text-sm sm:text-base text-[#0B2545] outline-none cursor-pointer transition-colors"
                >
                  {dentalServices.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="معاینه و مشاوره عمومی">
                    معاینه و مشاوره عمومی
                  </option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#1652B8] absolute left-1 top-1 pointer-events-none" />
              </div>
            </div>

            {/* انتخاب روز مراجعه (شمسی) */}
            <div className="text-right relative">
              <label
                htmlFor="visitDate"
                className="block text-xs font-bold text-[#1652B8] mb-2"
              >
                روز پیشنهادی مراجعه
              </label>
              <div className="relative">
                <select
                  id="visitDate"
                  name="visitDate"
                  value={effectiveDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full appearance-none bg-transparent pb-3 pl-8 border-b-2 border-slate-200 focus:border-[#1652B8] text-sm sm:text-base text-[#0B2545] outline-none cursor-pointer transition-colors"
                >
                  {!isClient && (
                    <option value="">در حال بارگذاری تقویم...</option>
                  )}
                  {availableDays.map((day) => (
                    <option key={day.value} value={day.value}>
                      {day.label}
                    </option>
                  ))}
                </select>
                <Calendar className="w-4 h-4 text-[#1652B8] absolute left-1 top-1 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* انتخاب بازه زمانی (شیفت صبح یا عصر) */}
          <div className="mt-9">
            <span className="flex items-center gap-1.5 text-xs font-bold text-[#1652B8] mb-3">
              <Clock className="w-3.5 h-3.5" />
              <span>بازه زمانی ترجیحی</span>
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {shifts.map((shift) => {
                const active = selectedShift === shift.id;
                return (
                  <button
                    key={shift.id}
                    type="button"
                    onClick={() => setSelectedShift(shift.id)}
                    className={`rounded-2xl px-5 py-3.5 text-sm font-bold border transition-all flex items-center justify-between cursor-pointer ${
                      active
                        ? "bg-[#1652B8] text-white border-[#1652B8] shadow-md shadow-blue-600/20"
                        : "bg-white/70 text-[#0B2545]/80 border-blue-100 hover:border-[#1652B8]/50"
                    }`}
                  >
                    <span>{shift.label}</span>
                    <span
                      className={`text-xs font-medium ${
                        active ? "text-blue-100" : "text-[#0B2545]/55"
                      }`}
                    >
                      {shift.time}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ردیف دکمه ثبت و توضیح حریم خصوصی */}
          <div className="mt-10 flex flex-col sm:flex-row items-center gap-5 sm:gap-7">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-royal w-full sm:w-auto px-9 py-4 rounded-full text-white font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 disabled:opacity-70 cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
              <span>
                {isSubmitting ? "در حال ثبت نوبت..." : "ثبت درخواست نوبت"}
              </span>
            </button>

            <p className="text-xs text-[#0B2545]/60 leading-relaxed text-center sm:text-right">
              اطلاعات شما کاملاً محرمانه می‌ماند و تنها برای هماهنگی زمان ویزیت
              استفاده خواهد شد.
            </p>
          </div>
        </form>
      </div>

      {/* پنجره تأیید نوبت (Modal) با کد رهگیری */}
      <AnimatePresence>
        {receipt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setReceipt(null)}
            className="fixed inset-0 z-50 bg-[#0B2545]/45 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="booking-modal-title"
              className="relative w-full max-w-md rounded-[28px] bg-white p-7 sm:p-8 shadow-2xl border border-blue-100 text-right"
            >
              <button
                onClick={() => setReceipt(null)}
                aria-label="بستن پنجره"
                className="absolute top-5 left-5 p-2 rounded-full text-[#0B2545]/50 hover:bg-slate-100 hover:text-[#0B2545] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <h3
                id="booking-modal-title"
                className="text-xl font-black text-[#0B2545]"
              >
                درخواست نوبت شما ثبت شد
              </h3>
              <p className="mt-2 text-sm text-[#0B2545]/70 leading-relaxed">
                {receipt.fullName} عزیز، نوبت اولیه شما با موفقیت ثبت گردید و
                همکاران پذیرش به‌زودی با شما تماس می‌گیرند.
              </p>

              {/* جزئیات رزرو */}
              <div className="mt-6 rounded-2xl bg-[#F6F9FC] border border-blue-100/80 p-4 space-y-2.5 text-sm">
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-200/70">
                  <span className="text-[#0B2545]/60 font-medium">
                    کد پیگیری
                  </span>
                  <span
                    dir="ltr"
                    className="font-black text-[#1652B8] bg-blue-50 px-2.5 py-0.5 rounded-lg"
                  >
                    {receipt.code}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#0B2545]/60 font-medium">خدمت</span>
                  <span className="font-bold text-[#0B2545]">
                    {receipt.service}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#0B2545]/60 font-medium">
                    روز مراجعه
                  </span>
                  <span className="font-bold text-[#0B2545]">
                    {receipt.dateLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#0B2545]/60 font-medium">
                    بازه زمانی
                  </span>
                  <span className="font-bold text-[#0B2545]">
                    {receipt.shift}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#0B2545]/60 font-medium">
                    شماره تماس
                  </span>
                  <span dir="ltr" className="font-bold text-[#0B2545]">
                    {receipt.phone}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-[11px] text-[#0B2545]/50 text-center">
                توجه: این بخش در نسخه دمو به‌صورت شبیه‌سازی‌شده (بدون ارسال
                پیامک واقعی) عمل می‌کند.
              </p>

              <button
                onClick={() => setReceipt(null)}
                className="btn-royal w-full mt-5 py-3.5 rounded-full text-white font-bold text-sm cursor-pointer"
              >
                متوجه شدم
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
