export interface DentalService {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlight: string;
  image: string;
}

export interface Specialist {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  experience: string;
  medicalCode: string;
  image: string;
}

export interface SmileCase {
  id: string;
  category: string;
  patientTitle: string;
  story: string;
  procedures: string[];
  beforeImage: string;
  afterImage: string;
  patientImage: string;
  caption: string;
}

export const dentalServices: DentalService[] = [
  {
    id: "composite",
    title: "کامپوزیت ونیر",
    tagline: "اصلاح لبخند در یک جلسه، بدون آسیب به مینای دندان",
    description:
      "با استفاده از کامپوزیت‌های نانوهیبرید سوئیسی و آلمانی، فرم، رنگ و فاصله بین دندان‌ها تنها در یک جلسه با ظرافت هنری و بدون تراش اصلاح می‌شود.",
    highlight: "انجام در یک جلسه • لایه‌گذاری طبیعی",
    image: "./images/service-composite.jpg",
  },
  {
    id: "laminate",
    title: "لمینت سرامیکی",
    tagline: "درخشش کریستالی و ماندگاری بالای ۱۵ سال",
    description:
      "پوسته‌های فوق‌نازک سرامیکی ساخته‌شده با اسکن سه‌بعدی و تکنولوژی CAD/CAM که شفافیت طبیعی دندان را بازسازی کرده و در برابر تغییر رنگ کاملاً مقاوم هستند.",
    highlight: "طراحی دیجیتال • بدون تغییر رنگ",
    image: "./images/service-laminate.jpg",
  },
  {
    id: "implant",
    title: "ایمپلنت دیجیتال",
    tagline: "بازسازی دائمی دندان، با دقت جراحی سه‌بعدی",
    description:
      "کاشت ایمپلنت‌های تیتانیومی با راهنمای جراحی دیجیتال (Surgical Guide) بدون درد و خونریزی، برای بازگرداندن قدرت جویدن و زیبایی کاملاً طبیعی.",
    highlight: "بدون جراحی باز • ضمانت مادام‌العمر پایه",
    image: "./images/service-implant.jpg",
  },
  {
    id: "whitening",
    title: "بلیچینگ تخصصی",
    tagline: "روشن‌سازی ایمن دندان‌ها تا چند درجه",
    description:
      "سفید کردن اصولی دندان‌ها با ژل‌های محافظ مینا و دستگاه‌های نوری سرد، بدون ایجاد حساسیت دندانی برای درخشش فوری لبخند شما.",
    highlight: "بدون حساسیت • نتیجه فوری در ۴۵ دقیقه",
    image: "./images/service-whitening.jpg",
  },
  {
    id: "orthodontics",
    title: "ارتودنسی نامرئی",
    tagline: "مرتب‌سازی دندان‌ها بدون سیم و براکت",
    description:
      "استفاده از پلاک‌های شفاف و متحرک اختصاصی (Clear Aligners) که با شبیه‌سازی سه‌بعدی حرکت دندان‌ها، لبخند شما را بدون دیده شدن در طول درمان منظم می‌کند.",
    highlight: "کاملاً شفاف و متحرک • شبیه‌سازی نتیجه نهایی",
    image: "./images/service-ortho.jpg",
  },
];

export const specialists: Specialist[] = [
  {
    id: "radmanesh",
    name: "دکتر آرش رادمنش",
    specialty: "متخصص دندان‌پزشکی زیبایی و ترمیمی",
    bio: "طراح لبخند دیجیتال و متخصص ونیرهای سرامیکی و کامپوزیت با رویکرد حفظ حداکثری بافت سالم دندان.",
    experience: "فعالیت تخصصی از سال ۱۳۹۳",
    medicalCode: "نظام پزشکی: ۱۴۲۸۹۰",
    image: "./images/doctor-1.jpg",
  },
  {
    id: "kiani",
    name: "دکتر نیلوفر کیانی",
    specialty: "متخصص جراحی لثه و ایمپلنت",
    bio: "فلوشیپ ایمپلنت‌های دیجیتال و لیفت سینوس با بهره‌گیری از گایدهای جراحی سه‌بعدی بدون درد.",
    experience: "فعالیت تخصصی از سال ۱۳۹۵",
    medicalCode: "نظام پزشکی: ۱۵۶۳۲۰",
    image: "./images/doctor-2.jpg",
  },
  {
    id: "parsa",
    name: "دکتر سهراب پارسا",
    specialty: "متخصص ارتودنسی و ناهنجاری‌های فک",
    bio: "دارای بورد تخصصی ارتودنسی و مدرس درمان‌های نوین الاینر شفاف و ارتودنسی نامرئی.",
    experience: "فعالیت تخصصی از سال ۱۳۹۱",
    medicalCode: "نظام پزشکی: ۱۲۸۴۱۰",
    image: "./images/doctor-3.jpg",
  },
];

export const smileCases: SmileCase[] = [
  {
    id: "case-composite",
    category: "کامپوزیت ونیر",
    patientTitle: "تحول لبخند سارا با کامپوزیت ونیر",
    story:
      "سارا به دلیل وجود فاصله جزئی بین دندان‌های جلو و زردی خفیف مینا، هنگام لبخند زدن احساس راحتی نداشت. هدف ما خلق لبخندی طبیعی، روشن و هماهنگ با فرم صورت او تنها در یک جلسه بود.",
    procedures: [
      "طراحی دیجیتال لبخند (DSD) پیش از شروع کار",
      "اصلاح فرم دندان‌ها بدون کوچک‌ترین تراش مینا",
      "اجرای ۸ واحد کامپوزیت نانوهیبرید سوئیسی با شفافیت طبیعی",
    ],
    beforeImage: "./images/before-1.jpg",
    afterImage: "./images/after-1.jpg",
    patientImage: "./images/patient-1.jpg",
    caption:
      "لبخند سارا، قبل و بعد از درمان — طبیعی، درخشان و سرشار از اعتمادبه‌نفس.",
  },
  {
    id: "case-laminate",
    category: "لمینت سرامیکی",
    patientTitle: "اصلاح لبخند امیر با لمینت سرامیکی",
    story:
      "امیر به دنبال راهکاری ماندگار برای اصلاح نامرتبی خفیف و لب‌پریدگی لبه دندان‌های قدامی بود تا در جلسات کاری خود لبخندی بی‌نقص و جذاب داشته باشد.",
    procedures: [
      "اسکن سه‌بعدی داخل دهانی بدون نیاز به قالب‌گیری سنتی",
      "آماده‌سازی میکروسکوپی در حد ۰.۳ میلی‌متر",
      "نصب ۱۰ واحد لمینت سرامیکی E-max با رنگ طبیعی",
    ],
    beforeImage: "./images/before-2.jpg",
    afterImage: "./images/after-2.jpg",
    patientImage: "./images/patient-2.jpg",
    caption:
      "لبخند امیر، قبل و بعد از لمینت — ظرافت سرامیکی با ماندگاری طولانی.",
  },
  {
    id: "case-whitening",
    category: "بلیچینگ تخصصی",
    patientTitle: "درخشش دوباره لبخند نگار با بلیچینگ",
    story:
      "نگار برای مراسم خود به دنبال روشن‌تر شدن رنگ طبیعی دندان‌هایش بدون تغییر در فرم دندان‌ها بود که با یک جلسه بلیچینگ ترکیبی به نتیجه دلخواه رسید.",
    procedures: [
      "جرم‌گیری و بروساژ اولتراسونیک ملایم",
      "ایزولاسیون کامل لثه و اعمال ژل محافظ مینا",
      "روشن‌سازی ۴ درجه‌ای در یک جلسه ۴۵ دقیقه‌ای",
    ],
    beforeImage: "./images/before-1.jpg",
    afterImage: "./images/after-1.jpg",
    patientImage: "./images/patient-1.jpg",
    caption: "نتیجه بلیچینگ تخصصی بدون ایجاد کوچک‌ترین حساسیت دندانی.",
  },
  {
    id: "case-ortho",
    category: "ارتودنسی نامرئی",
    patientTitle: "مرتب‌سازی لبخند کیان با الاینر شفاف",
    story:
      "کیان تمایلی به استفاده از براکت‌های فلزی نداشت؛ با استفاده از پلاک‌های شفاف دیجیتال، دندان‌های او طی ۶ ماه بدون دیده شدن مرتب شدند.",
    procedures: [
      "شبیه‌سازی سه‌بعدی حرکت دندان‌ها از روز اول تا پایان درمان",
      "تحویل سری پلاک‌های شفاف متحرک اختصاصی",
      "پایش ماهانه و تثبیت نتیجه با ریتینر نامرئی",
    ],
    beforeImage: "./images/before-2.jpg",
    afterImage: "./images/after-2.jpg",
    patientImage: "./images/patient-2.jpg",
    caption: "ارتودنسی نامرئی؛ راهکاری مدرن برای نظم بخشیدن به دندان‌ها.",
  },
];
