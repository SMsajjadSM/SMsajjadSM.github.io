import type { L } from "../types";

export const projects: {
  id: string;
  title: L;
  summary: L;
  tags: string[];
  outcomes: L[];
  links?: { label: string; url: string }[];
  featured?: boolean;
}[] = [
  {
    id: "Asaf-haml",
    featured: true,
    title: {
      fa: "Asaf-haml",
      en: "Asaf-haml",
    },
    summary: {
      fa: "پروژه‌ای وابسته به وزارت راه برای حمل‌ونقل؛ با هدف حذف ثبت فیزیکی حواله‌های بار و بارنامه‌ها و ایجاد بستری برای ارائه خدمات حمل‌ونقل آنلاین و هوشمند.",
      en: "A transportation platform affiliated with the Ministry of Roads and Urban Development, designed to replace the physical registration of freight orders and waybills with online, intelligent transportation services.",
    },
    tags: ["React", "TypeScript"],
    outcomes: [
      {
        fa: "یکپارچه‌سازی با API وابسته به وزارت راه",
        en: "Integrated with an API provided by the Ministry of Roads and Urban Development.",
      },
      {
        fa: "ارائه امکاناتی مانند امضای دیجیتال و نقشه مسیریابی",
        en: "Implemented features such as digital signatures and route mapping.",
      },
    ],
    links: [{ label: "Github", url: "https://asaf724.com/" }],
  },
  {
    id: "asaf724",
    featured: true,
    title: {
      fa: "وب‌سایت بیمه بین‌المللی",
      en: "International Insurance Website",
    },
    summary: {
      fa: "بستری برای ارائه و فروش بیمه‌نامه‌های بین‌المللی.",
      en: "A platform for offering and selling international insurance policies.",
    },
    tags: ["Alpine.js", "jQuery", "Axios"],
    outcomes: [
      {
        fa: "امکان نرخ‌گیری آنلاین بیمه بر اساس اطلاعات واردشده",
        en: "Enabled users to get insurance quotes online based on the information they provide.",
      },
    ],
    links: [{ label: "Website", url: "https://asaf724.com/" }],
  },
];
