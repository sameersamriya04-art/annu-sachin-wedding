import { useEffect, useRef, type ElementType, type ReactNode } from 'react';
import { gsap, prefersReducedMotion } from '../lib/scroll';

/** Masked line-by-line heading reveal (text masking effect). */
export function MaskHeading({ lines, as: Tag = 'h2', className = '' }: { lines: ReactNode[]; as?: ElementType; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current!.querySelectorAll('[data-line] > span'), { yPercent: 110 }, {
        yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.09,
        scrollTrigger: { trigger: ref.current, start: 'top 85%' },
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <Tag ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} data-line className="block overflow-hidden pb-[0.06em]"><span className="block">{l}</span></span>
      ))}
    </Tag>
  );
}

/** Fade/rise reveal for any block, with optional stagger on children marked [data-stagger]. */
export function Reveal({ children, className = '', y = 40, as: Tag = 'div' }: { children: ReactNode; className?: string; y?: number; as?: ElementType }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const kids = ref.current!.querySelectorAll('[data-stagger]');
      gsap.fromTo(kids.length ? kids : ref.current, { opacity: 0, y }, {
        opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.1,
        scrollTrigger: { trigger: ref.current, start: 'top 88%' },
      });
    }, ref);
    return () => ctx.revert();
  }, [y]);
  return <Tag ref={ref} className={className}>{children}</Tag>;
}
