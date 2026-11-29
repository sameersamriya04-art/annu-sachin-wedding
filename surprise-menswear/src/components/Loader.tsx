import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../lib/scroll';

export default function Loader({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(true);
  const [pct, setPct] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) { setShow(false); onDone(); return; }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1400);
      setPct(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else { setShow(false); setTimeout(onDone, 250); }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          role="status"
          aria-label="Loading"
        >
          <div className="overflow-hidden">
            <motion.p initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-extrabold tracking-[0.35em] [font-stretch:125%] sm:text-6xl">
              SURPRISE
            </motion.p>
          </div>
          <p className="label mt-4 text-[10px] text-gold">The Men's Edit</p>
          <div className="mt-10 h-px w-48 bg-white/10"><div className="h-full bg-gold" style={{ width: `${pct}%` }} /></div>
          <p className="mt-3 font-display text-xs tabular-nums text-mute">{pct}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
