import { useEffect, useRef, useState } from 'react';

interface StatCounterProps {
  target?: number;
  suffix?: string;
  staticLabel?: string;
}

export function StatCounter({ target, suffix = '', staticLabel }: StatCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [count, setCount] = useState<number>(target ?? 0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (target === undefined) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCount(target);
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setCount(target);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 900;
          const start = performance.now();

          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          setCount(0);
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  if (staticLabel) {
    return <span>{staticLabel}</span>;
  }

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}
