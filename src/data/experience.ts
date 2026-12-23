import type { L } from "../types";

export const experience: {
  role: L;
  company: string;
  start: string;
  end?: string;
  summary: L;
  outcomes: L[];
}[] = [
  {
    role: {
      fa: "توسعه دهنده ی فرانت اند و طراحی سایت",
      en: "Frontend Developer & Web Designer",
    },
    company: "Asaf (آینده سازان اسایش فردا)",
    start: "2025",
    end: "2026",
    summary: {
      fa: "کارشناس فنی IT و برنامه نویس و طراح سایت",
      en: "IT Technical Specialist, Web Developer, and Designer.",
    },
    outcomes: [
      {
        fa: "پیاده سازی پروژه های متعدد و سازمانی با حجم بالا",
        en: "Delivered multiple high-traffic enterprise-level web applications.",
      },
      {
        fa: "تعامل و یکپارچه سازی کد بین اعضای تیم",
        en: "Collaborated with team members to standardize and unify codebase.",
      },
    ],
  },
  {
    role: {
      fa: "تولید محتوای SEO ، دیجیتال مارکتینگ",
      en: "SEO Content Creator & Digital Marketer",
    },
    company: "Sakhtiman",
    start: "2024",
    end: "2025",
    summary: {
      fa: "تولید محتوای SEO و مدیریت سایت",
      en: "SEO content production and website management.",
    },
    outcomes: [
      {
        fa: "بالا بردن فروش سایت و جذب مشتریان",
        en: "Increased website sales and customer acquisition rates.",
      },
      {
        fa: "بالا بردن رتبه سایت در موتورهای جستجو",
        en: "Improved search engine rankings and organic visibility.",
      },
    ],
  },
];
