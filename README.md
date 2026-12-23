# Bilingual Portfolio (FA / EN)

Static React + TypeScript + Vite + Tailwind site. No backend, no database. Persian (RTL) and English (LTR), light/dark themes.

## Run locally
```bash
npm install
npm run dev
```

## Edit your content
All content lives in `src/data/`. Every visible string is `{ fa, en }`.

| File | What it controls |
| --- | --- |
| `profile.ts` | Name, role, summary, contact, education, philosophy, highlights |
| `skills.ts` | Skill groups (level 1–5) |
| `experience.ts` | Work history (omit `end` for the current job) |
| `projects.ts` | Projects (`featured: true` shows on Home) |
| `articles.ts` | Articles |
| `../i18n/strings.ts` | UI labels |

### Add an article
Append an object to the array in `src/data/articles.ts`:
```ts
{
  slug: 'my-new-post',          // unique, URL-safe
  date: '2025-06-01',
  tags: ['React'],
  title:   { fa: '…', en: '…' },
  summary: { fa: '…', en: '…' },
  body:    { fa: `## …`, en: `## …` },   // Markdown
}
```
Code fences: use `~~~ts … ~~~` (easiest inside template literals) or triple backticks (escape each backtick as `\``).

### Remove an article
Delete its object from `articles.ts`. Tags and the list update automatically.

## Deploy to GitHub Pages
1. Push to `main`.
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push.

### `base` for repo vs. custom domain
`vite.config.ts` defaults to `base: './'` (relative assets), and the app uses `HashRouter`, so it works as-is at:
- `https://user.github.io/repo-name/`
- `https://user.github.io/` (user site repo)
- a custom domain (add a `public/CNAME` file containing the domain)

To force an absolute base instead, build with `VITE_BASE=/repo-name/` (project site) or `VITE_BASE=/` (custom domain / user site), e.g. add `env: VITE_BASE: /${{ github.event.repository.name }}/` to the build step.

Article URLs look like `https://…/#/articles/my-new-post`.
