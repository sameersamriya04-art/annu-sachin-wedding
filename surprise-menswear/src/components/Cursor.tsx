import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/scroll';

/** Desktop-only follower ring. The native cursor stays visible, so nothing is hidden from users. */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || prefersReducedMotion() || !ring.current) return;
    const el = ring.current;
    el.style.display = 'block';
    let x = -100, y = -100, cx = -100, cy = -100, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      const t = e.target as HTMLElement;
      el.classList.toggle('cursor--hover', !!t.closest('a,button,select,input,[role="tab"]'));
    };
    const down = () => el.classList.add('cursor--down');
    const up = () => el.classList.remove('cursor--down');
    const loop = () => {
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', down); window.removeEventListener('pointerup', up); };
  }, []);
  return <div ref={ring} className="cursor-ring" aria-hidden style={{ display: 'none' }}><span /></div>;
}
