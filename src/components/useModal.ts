import { useEffect, useRef, type MouseEvent, type PointerEvent } from 'react';

/** Yerel <dialog>: açılınca sayfa kaydırması durur, zemine tıklayınca ve Escape ile kapanır. */
export function useModal(onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  const pressedBackdrop = useRef(false);

  useEffect(() => {
    const element = ref.current!;
    if (!element.open) element.showModal();
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = '';
    };
  }, []);

  return {
    close: () => ref.current?.close(),
    props: {
      ref,
      onClose,
      'data-lenis-prevent': true,
      onPointerDown: (e: PointerEvent) => (pressedBackdrop.current = e.target === ref.current),
      onClick: (e: MouseEvent) => {
        if (pressedBackdrop.current && e.target === ref.current) ref.current?.close();
      },
    },
  };
}
