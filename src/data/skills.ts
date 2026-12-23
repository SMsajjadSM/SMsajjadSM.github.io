import type { L } from "../types";

/** level: 1–5 */
export const skillGroups: {
  title: L;
  items: { name: string; level: number }[];
}[] = [
  {
    title: { fa: "فرانت‌اند", en: "Frontend" },
    items: [
      { name: "React", level: 5 },
      { name: "TypeScript", level: 4 },
      { name: "JavaScript", level: 5 },
      { name: "Tailwind CSS", level: 5 },
      { name: "Next.js", level: 4 },
    ],
  },
  {
    title: { fa: "معماری", en: "Architecture" },
    items: [
      { name: "Design systems", level: 4 },
      { name: "SSR ", level: 5 },
      { name: "SPA ", level: 5 },
      { name: "State management", level: 4 },
      { name: "SSG", level: 5 },
    ],
  },
  // ساختار پیشنهادی برای دسته‌بندی بهتر

  {
    title: { fa: "توسعه و ابزار", en: "Development & Tooling" },
    items: [
      { name: "Vite", level: 5 },
      { name: "TypeScript", level: 4 },
      { name: "Node.js", level: 3 },
      { name: "npm/pnpm", level: 5 },
    ],
  },
  {
    title: { fa: "تست و کیفیت", en: "Testing & Quality" },
    items: [
      { name: "Playwright", level: 4 },
      { name: "Vitest", level: 3 },
      { name: "ESLint", level: 4 },
    ],
  },
  {
    title: { fa: "زیرساخت و انتشار", en: "DevOps & Deployment" },
    items: [
      { name: "GitHub Actions", level: 4 },
      { name: "Vercel", level: 4 },
    ],
  },
];
