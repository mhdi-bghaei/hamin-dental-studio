import { Phone, Mail, MapPin, Clock } from "lucide-react";

const footerLinks = [
  { label: "درباره کلینیک", href: "#about" },
  { label: "خدمات تخصصی", href: "#services" },
  { label: "متخصصین", href: "#specialists" },
  { label: "نمونه کارها", href: "#portfolio" },
  { label: "رزرو نوبت", href: "#booking" },
];

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-[#235EB4] via-[#1B51A3] to-[#133E82] text-white overflow-hidden">
      {/* واترمارک بزرگ دندان مشابه طرح اصلی */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="absolute -bottom-16 -right-12 w-72 h-72 text-white/[0.06] pointer-events-none select-none"
      >
        <path d="M12 5.5c-1.8-1.5-4.8-1.5-6.2.6-1.4 2.1-.8 5.2.3 7.6.9 2 1.4 4.8 2.7 4.8 1.1 0 1.4-2.4 3.2-2.4s2.1 2.4 3.2 2.4c1.3 0 1.8-2.8 2.7-4.8 1.1-2.4 1.7-5.5.3-7.6-1.4-2.1-4.4-2.1-6.2-.6z" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
          {/* ستون برند */}
          <div className="lg:col-span-3 space-y-4">
            <a href="#" className="flex items-center gap-3 w-fit">
              <div className="w-11 h-11 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center">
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
                <span className="font-extrabold text-lg tracking-tight">
                  دنتال استودیو هامین
                </span>
                <span className="text-[11px] text-blue-200">
                  زیبایی و ایمپلنت دیجیتال
                </span>
              </div>
            </a>
            <p className="text-xs text-blue-100/80 leading-relaxed max-w-xs">
              مرکز تخصصی طراحی لبخند، کامپوزیت ونیر، لمینت سرامیکی و ایمپلنت
              دیجیتال با رویکرد زیبایی طبیعی و بدون درد.
            </p>
          </div>

          {/* لینک‌های دسترسی سریع */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold text-blue-200 tracking-wide mb-4">
              دسترسی سریع
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/85 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* اطلاعات تماس */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold text-blue-200 tracking-wide mb-4">
              تماس با ما
            </h3>
            <ul className="space-y-3 text-sm text-white/90">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sky-300 shrink-0" />
                <a
                  href="tel:02122001234"
                  dir="ltr"
                  className="hover:text-white transition-colors"
                >
                  ۰۲۱-۲۲۰۰۱۲۳۴
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-300 shrink-0" />
                <a
                  href="mailto:info@hamindental.ir"
                  dir="ltr"
                  className="hover:text-white transition-colors"
                >
                  info@hamindental.ir
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
                <span className="leading-relaxed text-xs sm:text-sm">
                  تهران، زعفرانیه، خیابان مقدس اردبیلی، پلاک ۴۲، طبقه سوم
                </span>
              </li>
            </ul>
          </div>

          {/* ساعات کاری */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold text-blue-200 tracking-wide mb-4 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>ساعات کاری</span>
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-white/90 leading-relaxed">
              <li>شنبه تا چهارشنبه: ۹:۰۰ تا ۲۰:۰۰</li>
              <li>پنج‌شنبه: ۹:۰۰ تا ۱۵:۰۰</li>
              <li className="text-blue-200">جمعه و ایام تعطیل: تعطیل</li>
            </ul>
          </div>

          {/* شبکه‌های اجتماعی بومی */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold text-blue-200 tracking-wide mb-4">
              همراه ما باشید
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href="#booking"
                className="inline-flex items-center gap-2.5 text-sm text-white/90 hover:text-white transition-colors"
              >
                <span className="w-8 h-8 rounded-xl bg-white/12 hover:bg-white/20 flex items-center justify-center transition-colors">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="w-4 h-4"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </span>
                <span>اینستاگرام</span>
              </a>

              <a
                href="#booking"
                className="inline-flex items-center gap-2.5 text-sm text-white/90 hover:text-white transition-colors"
              >
                <span className="w-8 h-8 rounded-xl bg-white/12 hover:bg-white/20 flex items-center justify-center transition-colors">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                </span>
                <span>واتساپ</span>
              </a>
            </div>
          </div>
        </div>

        {/* نوار پایینی */}
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-100/80">
          <p>© ۱۴۰۵ دنتال استودیو هامین — تمامی حقوق محفوظ است.</p>
          <p>نسخه دمو (نمونه‌کار طراحی وب • اطلاعات تماس فرضی هستند)</p>
        </div>
      </div>
    </footer>
  );
}