import type { ReactNode } from 'react';

export const PageTitle = ({ children }: { children: ReactNode }) => (
  <h1 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">{children}</h1>
);
export const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="mb-4 mt-12 text-xl font-semibold">{children}</h2>
);
export const Tags = ({ tags }: { tags: string[] }) => (
  <div className="flex flex-wrap gap-1.5">{tags.map((t) => <span key={t} className="chip" dir="ltr">{t}</span>)}</div>
);
