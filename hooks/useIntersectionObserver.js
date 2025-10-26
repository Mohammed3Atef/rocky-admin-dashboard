/**
 * Intersection Observer Hook
 * For lazy loading and infinite scroll
 */

import { useEffect, useRef, useState } from "react";

/**
 * Hook to detect when element is in viewport
 * @param {Object} options - IntersectionObserver options
 * @param {boolean} triggerOnce - Only trigger once
 */
export function useIntersectionObserver(options = {}, triggerOnce = false) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const targetRef = useRef(null);

  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;

    // Skip if already triggered and triggerOnce is true
    if (triggerOnce && hasTriggered) return;

    const observer = new IntersectionObserver(([entry]) => {
      const isVisible = entry.isIntersecting;
      setIsIntersecting(isVisible);

      if (isVisible && triggerOnce) {
        setHasTriggered(true);
      }
    }, options);

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, [options, triggerOnce, hasTriggered]);

  return [targetRef, isIntersecting];
}

export default useIntersectionObserver;
