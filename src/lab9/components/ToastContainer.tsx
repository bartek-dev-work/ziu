import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { Toast } from '../hooks/useToasts';

interface Props {
  toasts: Toast[];
  onDismiss?: (id: number) => void;
}

const TOAST_ICONS: Record<Toast['type'], string> = {
  success: '✓',
  error: '⚠',
  info: 'ℹ',
};

export function ToastContainer({ toasts, onDismiss }: Props) {
  const shouldReduce = useReducedMotion();

  const variants = {
    initial: { opacity: 0, x: shouldReduce ? 0 : 48, scale: shouldReduce ? 1 : 0.9 },
    animate: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: shouldReduce
        ? { duration: 0.15 }
        : { type: 'spring' as const, stiffness: 300, damping: 24 },
    },
    exit: {
      opacity: 0,
      x: shouldReduce ? 0 : 48,
      scale: shouldReduce ? 1 : 0.85,
      transition: { duration: 0.18 },
    },
  };

  return (
    <div className='toast-container' role='status' aria-live='polite'>
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            variants={variants}
            initial='initial'
            animate='animate'
            exit='exit'
            className={`toast toast-${t.type}`}
            onClick={() => onDismiss?.(t.id)}
          >
            <span className='toast-icon' aria-hidden='true'>
              {TOAST_ICONS[t.type]}
            </span>
            <span>{t.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
