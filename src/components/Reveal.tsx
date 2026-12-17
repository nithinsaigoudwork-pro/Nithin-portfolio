import type { ReactNode } from 'react';
import { useInView, usePrefersReducedMotion } from '../hooks/useScrollMotion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  yOffset?: number;
}

export function Reveal({
  children,
  className = '',
  delayMs = 0,
  yOffset = 20,
}: RevealProps) {
  const { ref, inView } = useInView();
  const reducedMotion = usePrefersReducedMotion();

  const isVisible = reducedMotion || inView;

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: reducedMotion ? '0ms' : `${delayMs}ms`,
        transform: isVisible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${yOffset}px, 0)`,
      }}
      className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}
