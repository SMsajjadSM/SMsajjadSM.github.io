import type { ReactNode } from 'react';
import CodeBlock from '../components/CodeBlock';

function inline(s: string): ReactNode[] {
  return s.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((p, i) => {
    if (p.startsWith('`') && p.length > 1)
      return <code key={i} dir="ltr" className="rounded bg-line/50 px-1.5 py-0.5 font-mono text-[0.9em]">{p.slice(1, -1)}</code>;
    if (p.startsWith('**') && p.length > 3) return <strong key={i}>{p.slice(2, -2)}</strong>;
    const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) return <a key={i} href={m[2]} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-4">{m[1]}</a>;
    return p;
  });
}

/** Tiny Markdown renderer: headings, lists, paragraphs, fenced code, inline code/bold/links. */
export function renderMarkdown(src: string): ReactNode[] {
  const lines = src.replace(/\r/g, '').split('\n');
  const out: ReactNode[] = [];
  let i = 0, k = 0;
  while (i < lines.length) {
    const line = lines[i];
    const fence = line.match(/^(```|~~~)\s*(\w*)/);
    if (fence) {
      const buf: string[] = []; i++;
      while (i < lines.length && !lines[i].startsWith(fence[1])) buf.push(lines[i++]);
      i++;
      out.push(<CodeBlock key={k++} code={buf.join('\n')} lang={fence[2]} />);
      continue;
    }
    const h = line.match(/^(#{1,3})\s+(.*)/);
    if (h) {
      const cls = h[1].length === 1 ? 'mt-10 text-3xl font-bold' : h[1].length === 2 ? 'mt-10 text-2xl font-bold' : 'mt-8 text-xl font-semibold';
      out.push(<h2 key={k++} className={cls}>{inline(h[2])}</h2>); i++; continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) items.push(lines[i++].replace(/^[-*]\s+/, ''));
      out.push(<ul key={k++} className="my-4 list-disc space-y-1 ps-6">{items.map((t, j) => <li key={j}>{inline(t)}</li>)}</ul>);
      continue;
    }
    if (!line.trim()) { i++; continue; }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,3}\s|[-*]\s|```|~~~)/.test(lines[i])) para.push(lines[i++]);
    out.push(<p key={k++} className="my-4">{inline(para.join(' '))}</p>);
  }
  return out;
}

export const readingMinutes = (text: string) => Math.max(1, Math.round(text.split(/\s+/).length / 200));
