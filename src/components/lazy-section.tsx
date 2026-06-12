import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';

interface LazySectionProps {
  children: ReactNode;
  minHeight?: number;
  rootMargin?: string;
}

export default function LazySection({
  children,
  minHeight = 480,
  rootMargin = '0px',
}: LazySectionProps) {
  const [shouldRender, setShouldRender] = useState(false);
  const placeholderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldRender) return;
    if (navigator.userAgent === 'ReactSnap') return;

    const placeholder = placeholderRef.current;
    if (!placeholder || typeof IntersectionObserver === 'undefined') {
      setShouldRender(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(placeholder);
    return () => observer.disconnect();
  }, [rootMargin, shouldRender]);

  const fallback = <div aria-hidden="true" style={{ minHeight }} />;

  if (!shouldRender) {
    return <div ref={placeholderRef} aria-hidden="true" style={{ minHeight }} />;
  }

  return <Suspense fallback={fallback}>{children}</Suspense>;
}
