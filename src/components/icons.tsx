import type { ReactNode } from 'react';

function Icon({ size = 18, children }: { size?: number; children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      {children}
    </svg>
  );
}

export const ArrowDown = () => <Icon><path d="M12 5v14M6 13l6 6 6-6" /></Icon>;
export const Mail = () => <Icon><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></Icon>;
export const Phone = () => (
  <Icon><path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" /></Icon>
);
export const Globe = () => (
  <Icon><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3.8 6 3.8 9s-.8 6-3.8 9c-3-3-3.8-6-3.8-9S9 6 12 3Z" /></Icon>
);
export const Cube = () => <Icon size={28}><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="m4 7.5 8 4.5 8-4.5M12 12v9" /></Icon>;
export const Flow = () => (
  <Icon size={28}><rect x="3" y="9" width="6" height="6" rx="1" /><rect x="15" y="3" width="6" height="6" rx="1" /><rect x="15" y="15" width="6" height="6" rx="1" /><path d="M9 12h3M15 6h-3v12h3" /></Icon>
);
export const Insight = () => (
  <Icon size={28}><path d="m3 14 4-5 4 3 6-8" /><circle cx="15.5" cy="15.5" r="3.5" /><path d="m18.2 18.2 2.8 2.8" /></Icon>
);
