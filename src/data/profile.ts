import type { L } from "../types";

export const profile = {
  name: { fa: "سجاد سیادتی", en: "Sajjad Siadati" } as L,
  role: {
    fa: "مهندس نرم‌افزار فرانت‌اند",
    en: "Frontend Software Engineer",
  } as L,
  headline: {
    fa: "رابط‌های سریع، در دسترس و قابل‌نگهداری می‌سازم.",
    en: "I build fast, accessible, maintainable interfaces.",
  } as L,
  summary: {
    fa: "شش سال تجربه در طراحی و توسعه محصولات وب، سامانه‌های طراحی و ابزارهای داخلی با تمرکز بر کارایی و تجربه کاربری.",
    en: "Six years designing and shipping bilingual web products, design systems and internal tools, with a focus on performance and usability.",
  } as L,
  location: { fa: "مشهد، ایران", en: "Mashhad, Iran" } as L,
  email: "sajjadsiadati1390@gmail.com.com",
  socials: [
    { label: "GitHub", url: "https://github.com/SMsajjadSM" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/sajjad-siadati/" },
    // { label: 'X', url: 'https://x.com/your-username' },
  ],
  highlights: [
    {
      value: 6,
      label: { fa: "سال تجربه حرفه‌ای", en: "years of experience" } as L,
    },
    {
      value: 4,
      label: {
        fa: "سال تجربه در حوزه ی دیجیتال مارکتینگ",
        en: "Years of experience in the field of digital marketing",
      } as L,
    },
    {
      value: 15,
      label: { fa: "پروژه های پیاده شده", en: "projects shipped" } as L,
    },
  ],
  background: {
    fa: "با علاقه به طراحی سایت وارد دنیای سایت شدم و بعد با آشنایی با برنامه نویسی در این حوزه خودم و به چالش کشیدم و هم اکنون با تیمی که دارم هر پروژه ای رو میتونم به زانو در بیارم",
    en: "With an interest in web design, I entered the world of websites, and later, by getting acquainted with programming in this field, I challenged myself; now, with the team I have, I can conquer any project",
  } as L,
  philosophy: [
    {
      fa: "اول سادگی؛ هر وابستگی هزینه‌ای دارد که باید توجیه شود.",
      en: "Simplicity first; every dependency comes with a cost that must be justified.",
    },
    {
      fa: "معماری درست، پیاده سازی زمان بر بهتر از پشتیبانی زمان بر",
      en: "Right architecture: implementation time is better than maintenance time.",
    },
    {
      fa: "همیشه در یادگیری، اینجا خبری از تعصب نیست!",
      en: "Always learning; there is no room for bias here!",
    },
  ] as L[],
  education: [
    {
      title: {
        fa: "کارشناسی مهندسی نرم‌افزار",
        en: "BSc in Software Engineering",
      } as L,
      place: { fa: "دانشگاه خاوران مشهد", en: "University of Mashhad" } as L,
      years: "2022–2026",
    },
  ],
  facts: [
    {
      k: { fa: "زبان‌ها", en: "Languages" } as L,
      v: { fa: "فارسی، انگلیسی", en: "Persian, English" } as L,
    },

    {
      k: { fa: "وضعیت", en: "Status" } as L,
      v: { fa: "آماده همکاری پروژه‌ای", en: "Open to project work" } as L,
    },
  ],
};
