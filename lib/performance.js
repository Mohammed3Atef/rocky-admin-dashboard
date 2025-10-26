/**
 * Performance Utilities
 * Helpers for monitoring and optimizing performance
 */

/**
 * Debounce function
 * Delays function execution until after wait time
 */
export function debounce(func, wait = 300) {
  let timeout;

  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };

    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle function
 * Limits function execution to once per wait time
 */
export function throttle(func, wait = 300) {
  let inThrottle;

  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;

      setTimeout(() => {
        inThrottle = false;
      }, wait);
    }
  };
}

/**
 * Measure component render time
 */
export function measureRender(componentName, callback) {
  if (typeof window === "undefined" || !window.performance) {
    callback();
    return;
  }

  const startMark = `${componentName}-start`;
  const endMark = `${componentName}-end`;
  const measureName = `${componentName}-render`;

  performance.mark(startMark);
  callback();
  performance.mark(endMark);

  performance.measure(measureName, startMark, endMark);

  const measure = performance.getEntriesByName(measureName)[0];
  console.log(`${componentName} rendered in ${measure.duration.toFixed(2)}ms`);

  // Cleanup
  performance.clearMarks(startMark);
  performance.clearMarks(endMark);
  performance.clearMeasures(measureName);
}

/**
 * Lazy load image
 */
export function lazyLoadImage(src, placeholder = null) {
  return new Promise((resolve, reject) => {
    const img = new Image();

    img.onload = () => resolve(src);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));

    img.src = src;

    // Return placeholder while loading
    if (placeholder) {
      resolve(placeholder);
    }
  });
}

/**
 * Request idle callback wrapper
 */
export function requestIdleCallback(callback) {
  if (typeof window === "undefined") {
    callback();
    return;
  }

  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(callback);
  } else {
    setTimeout(callback, 1);
  }
}

/**
 * Memoize function results
 */
export function memoize(fn) {
  const cache = new Map();

  return (...args) => {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = fn(...args);
    cache.set(key, result);

    return result;
  };
}

/**
 * Log performance metrics
 */
export function logPerformanceMetrics() {
  if (typeof window === "undefined" || !window.performance) {
    return;
  }

  const perfData = window.performance.timing;
  const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
  const connectTime = perfData.responseEnd - perfData.requestStart;
  const renderTime = perfData.domComplete - perfData.domLoading;

  console.group("Performance Metrics");
  console.log(`Page Load Time: ${pageLoadTime}ms`);
  console.log(`Connect Time: ${connectTime}ms`);
  console.log(`Render Time: ${renderTime}ms`);
  console.groupEnd();
}
