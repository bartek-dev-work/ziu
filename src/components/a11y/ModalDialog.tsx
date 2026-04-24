import { ReactNode, RefObject, useEffect } from 'react';
import { FocusTrap } from './FocusTrap';

interface ModalDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  triggerRef: RefObject<HTMLElement | null>;
}

/**
 * ModalDialog (Lab 8, Zadanie E) — okno modalne z FocusTrap.
 * role="dialog" + aria-modal + aria-labelledby; Escape zamyka i przywraca fokus.
 */
export function ModalDialog({ isOpen, onClose, title, children, triggerRef }: ModalDialogProps) {
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} aria-hidden="true">
      <FocusTrap onEscape={onClose} triggerRef={triggerRef}>
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="modal-content"
          onClick={e => e.stopPropagation()}
        >
          <h2 id="modal-title">{title}</h2>
          {children}
          <div className="modal-actions">
            <button type="button" onClick={onClose}>
              Zamknij
            </button>
          </div>
        </div>
      </FocusTrap>
    </div>
  );
}
