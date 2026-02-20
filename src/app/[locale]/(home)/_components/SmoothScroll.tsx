'use client';

import { useEffect } from 'react';

export function SmoothScroll() {
  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return; // Don't apply smooth scrolling if user prefers reduced motion
    }

    // Handle anchor link clicks for smooth scrolling
    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      // Check for both regular anchor tags and Next.js Link components
      const link = target.closest('a[href^="#"]') as HTMLAnchorElement | null;

      if (!link) {
        return;
      }

      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) {
        return;
      }

      const targetId = href.substring(1);
      if (!targetId) {
        return;
      }

      // Prevent default navigation to handle it ourselves
      event.preventDefault();
      event.stopPropagation();

      // Scroll to target element
      const scrollToTarget = () => {
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
          const headerOffset = 80; // Account for fixed header if any
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: Math.max(0, offsetPosition),
            behavior: 'smooth',
          });
        }
      };

      // Try immediately, then retry after a short delay if element not found
      scrollToTarget();
      setTimeout(scrollToTarget, 100);
    };

    // Also handle hash changes in URL
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1);
      if (hash) {
        setTimeout(() => {
          const targetElement = document.getElementById(hash);
          if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({
              top: Math.max(0, offsetPosition),
              behavior: 'smooth',
            });
          }
        }, 100);
      }
    };

    // Add event listeners
    document.addEventListener('click', handleAnchorClick, true);
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      document.removeEventListener('click', handleAnchorClick, true);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  return null;
}

