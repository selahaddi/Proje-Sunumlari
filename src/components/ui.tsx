import type { AnchorHTMLAttributes, ReactNode } from 'react';

/** `*işaretli*` sözcükler ince ve petrol yazılır. */
export function Accent({ text }: { text: string }) {
  return text.split(/(\*[^*]+\*)/).map((part, i) =>
    part.startsWith('*') ? (
      <em key={i} className="font-light not-italic text-petrol opacity-80">
        {part.slice(1, -1)}
      </em>
    ) : (
      part
    ),
  );
}

export function Eyebrow({ children, centered = false }: { children: ReactNode; centered?: boolean }) {
  const rule = <span aria-hidden="true" className="h-px w-12 bg-petrol/25" />;
  return (
    <p className={`mb-6 flex items-center gap-5 text-xs font-bold tracking-[0.18em] text-petrol ${centered ? 'justify-center' : ''}`}>
      {centered && rule}
      {children}
      {rule}
    </p>
  );
}

interface SectionProps {
  id: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  centered?: boolean;
  children: ReactNode;
}

export function Section({ id, eyebrow, title, lead, centered = false, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-14 md:py-20">
      <div className={`reveal mb-10 max-w-3xl md:mb-14 ${centered ? 'mx-auto text-center' : ''}`}>
        {eyebrow && <Eyebrow centered={centered}>{eyebrow}</Eyebrow>}
        <h2 id={`${id}-title`} className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
          <Accent text={title} />
        </h2>
        {lead && <p className="mt-5 leading-relaxed text-ink-soft md:text-lg">{lead}</p>}
      </div>
      {children}
    </section>
  );
}

export function ExternalLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}

export const linkClass = 'text-petrol underline-offset-4 hover:underline font-semibold';
export const primaryButton = 'btn btn-solid px-7 py-3 text-sm';
export const secondaryButton = 'btn btn-soft px-7 py-3 text-sm';
