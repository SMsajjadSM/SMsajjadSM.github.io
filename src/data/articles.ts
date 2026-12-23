import type { L } from "../types";

/**
 * ADD AN ARTICLE: append an object to this array.
 * `body` is Markdown (headings #/##/###, lists, **bold**, `code`, [links](url), and
 * fenced code blocks using ~~~lang ... ~~~ or triple backticks).
 * REMOVE: delete the object. Slugs must be unique and URL-safe.
 */
export type Article = {
  slug: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  title: L;
  summary: L;
  body: L;
};

export const articles: Article[] = [
  //   {
  //     slug: 'logical-properties-rtl',
  //     date: '2025-03-10',
  //     tags: ['CSS', 'RTL'],
  //     title: { fa: 'ویژگی‌های منطقی CSS؛ پایان دردسر راست‌به‌چپ', en: 'CSS Logical Properties: The End of RTL Pain' },
  //     summary: {
  //       fa: 'چرا margin-inline-start بهتر از margin-left است و چگونه مهاجرت کنیم.',
  //       en: 'Why margin-inline-start beats margin-left, and how to migrate.',
  //     },
  //     body: {
  //       fa: `## مشکل چیست؟
  // وقتی از **left** و **right** استفاده می‌کنید، با تغییر جهت صفحه باید همه چیز را دوباره بنویسید.
  // ## راه‌حل
  // به‌جای آن از ویژگی‌های منطقی استفاده کنید:
  // ~~~css
  // .card {
  //   margin-inline-start: 1rem;
  //   padding-inline: 1.5rem;
  //   border-inline-end: 1px solid currentColor;
  // }
  // ~~~
  // ## فهرست مهاجرت
  // - margin-left را به margin-inline-start تبدیل کنید.
  // - text-align: left را به start تغییر دهید.
  // - آیکون‌های جهت‌دار را در حالت RTL بچرخانید.
  // `,
  //       en: `## What is the problem?
  // When you use **left** and **right**, every layout has to be rewritten when the page direction changes.
  // ## The fix
  // Use logical properties instead:
  // ~~~css
  // .card {
  //   margin-inline-start: 1rem;
  //   padding-inline: 1.5rem;
  //   border-inline-end: 1px solid currentColor;
  // }
  // ~~~
  // ## Migration checklist
  // - Replace margin-left with margin-inline-start.
  // - Change text-align: left to start.
  // - Flip directional icons in RTL.
  // `,
  //     },
  //   },
  //   {
  //     slug: 'static-sites-github-pages',
  //     date: '2025-01-22',
  //     tags: ['Tooling', 'Deployment'],
  //     title: { fa: 'استقرار سایت ایستا روی GitHub Pages', en: 'Deploying a Static Site to GitHub Pages' },
  //     summary: {
  //       fa: 'یک گردش‌کار ساده با GitHub Actions بدون هیچ سروری.',
  //       en: 'A simple GitHub Actions workflow with no server at all.',
  //     },
  //     body: {
  //       fa: `## چرا ایستا؟
  // سایت ایستا ارزان، سریع و امن است. فقط کافی است خروجی ساخت را منتشر کنید.
  // ~~~bash
  // npm ci
  // npm run build
  // ~~~
  // سپس در تنظیمات مخزن، منبع Pages را روی **GitHub Actions** بگذارید.`,
  //       en: `## Why static?
  // A static site is cheap, fast and safe. You only publish the build output.
  // ~~~bash
  // npm ci
  // npm run build
  // ~~~
  // Then set the Pages source to **GitHub Actions** in the repository settings.`,
  //     },
  //   },
];
