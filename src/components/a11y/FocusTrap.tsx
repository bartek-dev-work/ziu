import { ReactNode, RefObject, useEffect, useRef } from 'react';

const FOCUSABLE_SELECTORS = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
  'details > summary',
].join(', ');

interface FocusTrapProps {
  children: ReactNode;
  onEscape?: () => void;
  triggerRef?: RefObject<HTMLElement | null>;
}

/**
 * Tab/Shift+Tab krąży wewnątrz kontenera; Escape wywołuje onEscape i przywraca fokus.
 */
export function FocusTrap({ children, onEscape, triggerRef }: FocusTrapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  // Przechowujemy najnowsze referencje w refach, aby useEffect nie restartował
  // się na każdym renderze rodzica (inaczej wpisywanie do inputa kradnie fokus).
  const onEscapeRef = useRef(onEscape);
  const triggerRefRef = useRef(triggerRef);
  onEscapeRef.current = onEscape;
  triggerRefRef.current = triggerRef;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const getFocusable = () =>
      Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS))
        .filter(el => !el.closest('[aria-hidden="true"]'));

    getFocusable()[0]?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onEscapeRef.current?.();
        triggerRefRef.current?.current?.focus();
        return;
      }

      if (e.key !== 'Tab') return;
      const focusable = getFocusable();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      triggerRefRef.current?.current?.focus();
    };
  }, []);

  return <div ref={containerRef}>{children}</div>;
}
