import type { AnchorHTMLAttributes, ReactNode } from 'react';

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-16 md:py-24">
      <h2 id={`${id}-title`} className="mb-10 max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function ExternalLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}

export const linkClass = 'text-petrol underline-offset-4 hover:underline font-medium';
export const primaryButton =
  'inline-flex items-center rounded-md bg-petrol px-5 py-3 font-medium text-on-petrol hover:opacity-90';
export const secondaryButton =
  'inline-flex items-center rounded-md border border-line bg-panel px-5 py-3 font-medium hover:border-petrol';
