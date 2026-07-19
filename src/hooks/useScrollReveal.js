import { useState, useEffect, useRef } from 'react';

export function useScrollReveal(options = {}) {
  const [isRevealed, setIsRevealed] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const currentElement = elementRef.current;
    if (!currentElement) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsRevealed(true);
        if (options.triggerOnce !== false) {
          observer.unobserve(currentElement);
        }
      } else if (options.triggerOnce === false) {
        setIsRevealed(false);
      }
    }, {
      threshold: options.threshold || 0.1,
      rootMargin: options.rootMargin || '0px',
    });

    observer.observe(currentElement);

    return () => {
      if (currentElement && options.triggerOnce !== false) {
        try {
          observer.unobserve(currentElement);
        } catch (e) {
          // ignore
        }
      }
    };
  }, [options.threshold, options.rootMargin, options.triggerOnce]);

  return [elementRef, isRevealed];
}
