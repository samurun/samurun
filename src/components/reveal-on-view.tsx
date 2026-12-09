'use client';

import { useEffect, useRef, type ReactNode } from 'react';

import { cn } from '@/lib/utils';

/**
 * Plays the transitions.dev "Texts reveal" (.t-stagger) when the block
 * scrolls into view. Put `t-stagger-line t-stagger-line--N` on the children.
 *
 * The server renders the lines visible (.t-stagger--on-view without
 * .is-armed, see globals.css), so nothing stays hidden without JS. After
 * hydration, a block that starts below the top three quarters of the
 * viewport is armed (hidden) and revealed once by an IntersectionObserver;
 * one already on screen is left as it is.
 */
export default function RevealOnView({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Already in the upper three quarters of the viewport: leave it shown.
    // A block just peeking in at the bottom edge still gets the reveal.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.75 && rect.bottom > 0) return;

    el.classList.add('is-armed');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        // Reference orchestration: reset, flush, then add .is-shown.
        el.classList.remove('is-hiding', 'is-shown');
        void el.offsetHeight;
        el.classList.add('is-shown');
        observer.disconnect();
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn('t-stagger t-stagger--on-view', className)}>
      {children}
    </div>
  );
}
