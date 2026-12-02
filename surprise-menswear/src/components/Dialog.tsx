import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';
import { lockScroll } from '../lib/scroll';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  variant?: 'drawer' | 'modal' | 'full';
  hideClose?: boolean;
}

const FOCUSABLE = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';

/** Accessible overlay: focus trap, Esc to close, focus restore, scroll lock. */
export default function Dialog({ open, onClose, label, children, variant = 'drawer', hideClose }: DialogProps) {
  const panel = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    lockScroll(true);
    const t = setTimeout(() => {
      const first = panel.current?.querySelector<HTMLElement>('[data-autofocus]') ?? panel.current?.querySelector<HTMLElement>(FOCUSABLE);
      first?.focus();
    }, 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); closeRef.current(); }
      if (e.key === 'Tab' && panel.current) {
        const els = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
        if (!els.length) return;
        const first = els[0], last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      lockScroll(false);
      prev?.focus?.();
    };
  }, [open]);

  const pos =
    variant === 'drawer' ? 'right-0 top-0 h-full w-full max-w-[440px]' :
    variant === 'full' ? 'inset-0' :
    'left-1/2 top-1/2 w-[calc(100%-32px)] max-w-5xl max-h-[calc(100dvh-32px)]';
  const anim =
    variant === 'drawer' ? { initial: { x: '100%' }, animate: { x: 0 }, exit: { x: '100%' } } :
    variant === 'full' ? { initial: { opacity: 0, y: -24 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -24 } } :
    { initial: { opacity: 0, scale: 0.96, y: 20 }, animate: { opacity: 1, scale: 1, y: 0 }, exit: { opacity: 0, scale: 0.97, y: 10 } };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80]" role="presentation">
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <div className={`absolute ${pos}`} style={variant === 'modal' ? { transform: 'translate(-50%,-50%)' } : undefined}>
            <motion.div
              ref={panel}
              role="dialog"
              aria-modal="true"
              aria-label={label}
              {...anim}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex h-full flex-col overflow-hidden bg-coal text-ivory shadow-2xl ${variant === 'modal' ? 'max-h-[calc(100dvh-32px)] border border-white/10' : ''} ${variant === 'full' ? 'bg-ink/95' : ''}`}
              data-lenis-prevent
            >
              {!hideClose && (
                <button
                  onClick={onClose}
                  className="btn-icon absolute right-3 top-3 z-10"
                  aria-label={`Close ${label}`}
                >
                  <X size={20} />
                </button>
              )}
              {children}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
