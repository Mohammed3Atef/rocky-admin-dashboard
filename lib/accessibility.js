/**
 * Accessibility Utilities
 * Helper functions for a11y features
 */

/**
 * Trap focus within an element (for modals)
 */
export function trapFocus(element) {
  const focusableElements = element.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  const handleKeyDown = (e) => {
    if (e.key !== "Tab") return;

    if (e.shiftKey) {
      // Shift + Tab
      if (document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      }
    } else {
      // Tab
      if (document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  };

  element.addEventListener("keydown", handleKeyDown);

  // Focus first element
  firstElement?.focus();

  // Return cleanup function
  return () => {
    element.removeEventListener("keydown", handleKeyDown);
  };
}

/**
 * Announce message to screen readers
 */
export function announce(message, priority = "polite") {
  const liveRegion = document.createElement("div");
  liveRegion.setAttribute("role", "status");
  liveRegion.setAttribute("aria-live", priority);
  liveRegion.setAttribute("aria-atomic", "true");
  liveRegion.className = "sr-only";
  liveRegion.textContent = message;

  document.body.appendChild(liveRegion);

  setTimeout(() => {
    document.body.removeChild(liveRegion);
  }, 1000);
}

/**
 * Get accessible label
 */
export function getAccessibleLabel(element) {
  return (
    element.getAttribute("aria-label") ||
    element.getAttribute("aria-labelledby") ||
    element.textContent ||
    ""
  );
}

/**
 * Check if element is focusable
 */
export function isFocusable(element) {
  if (element.disabled || element.hidden) return false;

  const tabindex = element.getAttribute("tabindex");
  if (tabindex && parseInt(tabindex) < 0) return false;

  const focusableTags = ["A", "BUTTON", "INPUT", "SELECT", "TEXTAREA"];
  return focusableTags.includes(element.tagName);
}

/**
 * Keyboard navigation helper
 */
export function handleArrowKeys(elements, currentIndex, key) {
  let nextIndex = currentIndex;

  switch (key) {
    case "ArrowDown":
    case "ArrowRight":
      nextIndex = (currentIndex + 1) % elements.length;
      break;
    case "ArrowUp":
    case "ArrowLeft":
      nextIndex = (currentIndex - 1 + elements.length) % elements.length;
      break;
    case "Home":
      nextIndex = 0;
      break;
    case "End":
      nextIndex = elements.length - 1;
      break;
    default:
      return currentIndex;
  }

  elements[nextIndex]?.focus();
  return nextIndex;
}
