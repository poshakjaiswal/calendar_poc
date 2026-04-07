import { useState, useCallback, useEffect, useRef } from 'react';

/**
 * useTooltip Hook
 *
 * Manages tooltip/popover state and positioning.
 * Provides smooth UX for hover interactions with audit details.
 *
 * Architecture: Handles all tooltip logic including positioning,
 * show/hide delays, and accessibility concerns.
 */
export function useTooltip(delay = 300) {
  const [isVisible, setIsVisible] = useState(false);
  const [content, setContent] = useState(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const timeoutRef = useRef(null);
  const targetRef = useRef(null);

  /**
   * Show tooltip with content at specified position
   */
  const show = useCallback((auditData, event) => {
    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Set timeout for delayed show (better UX)
    timeoutRef.current = setTimeout(() => {
      setContent(auditData);

      // Calculate position based on mouse/element position
      if (event && event.currentTarget) {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top;
        setPosition({ x, y });
      } else if (event && event.clientX !== undefined) {
        // Fallback to mouse position
        setPosition({ x: event.clientX, y: event.clientY });
      }

      setIsVisible(true);
    }, delay);
  }, [delay]);

  /**
   * Hide tooltip
   */
  const hide = useCallback(() => {
    // Clear show timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    // Delay hide slightly for better UX (allows moving to tooltip)
    timeoutRef.current = setTimeout(() => {
      setIsVisible(false);
      setContent(null);
    }, 100);
  }, []);

  /**
   * Hide immediately without delay
   */
  const hideImmediate = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsVisible(false);
    setContent(null);
  }, []);

  /**
   * Update tooltip position (for follow mouse behavior)
   */
  const updatePosition = useCallback((event) => {
    if (isVisible) {
      const x = event.clientX;
      const y = event.clientY;
      setPosition({ x, y });
    }
  }, [isVisible]);

  /**
   * Cleanup on unmount
   */
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  /**
   * Handle escape key to close tooltip
   */
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isVisible) {
        hideImmediate();
      }
    };

    if (isVisible) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isVisible, hideImmediate]);

  return {
    isVisible,
    content,
    position,
    show,
    hide,
    hideImmediate,
    updatePosition,
    targetRef,
  };
}

/**
 * useClickOutside Hook
 *
 * Detects clicks outside a referenced element.
 * Useful for closing dropdowns, modals, tooltips.
 */
export function useClickOutside(ref, callback) {
  useEffect(() => {
    const handleClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        callback(event);
      }
    };

    document.addEventListener('mousedown', handleClick);
    document.addEventListener('touchstart', handleClick);

    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('touchstart', handleClick);
    };
  }, [ref, callback]);
}
