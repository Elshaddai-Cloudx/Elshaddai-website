import { useEffect, useRef } from 'react';

/** Scales body-copy text while leaving headers, navigation and heading elements unchanged. */
export function useTripledBodyText<T extends HTMLElement>() {
  const rootRef = useRef<T>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const textElements = Array.from(root.querySelectorAll<HTMLElement>('*')).filter((element) => {
      if (element.closest('header, nav, h1, h2, h3, h4, h5, h6, [aria-hidden="true"]')) return false;
      return Array.from(element.childNodes).some((node) => node.nodeType === Node.TEXT_NODE && Boolean(node.textContent?.trim()));
    });

    let animationFrame = 0;
    const applyScale = () => {
      textElements.forEach((element) => element.style.removeProperty('font-size'));
      const sizes = textElements.map((element) => Number.parseFloat(window.getComputedStyle(element).fontSize));
      textElements.forEach((element, index) => {
        if (Number.isFinite(sizes[index])) element.style.fontSize = `${sizes[index] * 2}px`;
      });
    };
    const scheduleScale = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(applyScale);
    };

    applyScale();
    window.addEventListener('resize', scheduleScale);
    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', scheduleScale);
      textElements.forEach((element) => element.style.removeProperty('font-size'));
    };
  }, []);

  return rootRef;
}
