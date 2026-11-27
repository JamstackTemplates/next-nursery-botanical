import type { ReactNode } from 'react';
import { RidgeEdge } from './artwork';

type PageHeadProps = {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  art?: ReactNode;
};

/** Inner-page head: pressed-paper band with survey contours, closed by the Front Range ridgeline. */
export function PageHead({ eyebrow, title, children, art }: PageHeadProps) {
  return (
    <section className="surface-band topo-deco topo-left relative overflow-hidden">
      <div className="wrap grid items-end gap-8 pb-6 pt-12 md:grid-cols-12 md:pb-8 md:pt-16">
        <div className={art ? 'md:col-span-7' : 'md:col-span-9'}>
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1 className="mt-2 font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.025em] text-ink text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {children ? (
            <div className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              {children}
            </div>
          ) : null}
        </div>
        {art ? (
          <div className="md:col-span-5 md:justify-self-end">
            {art}
          </div>
        ) : null}
      </div>
      <RidgeEdge fill="var(--paper)" back="var(--glass)" />
    </section>
  );
}
