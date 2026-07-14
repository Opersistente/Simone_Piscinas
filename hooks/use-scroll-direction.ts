"use client";

import { useEffect, useRef, useState } from "react";

/**
 * True while the user is scrolling down past `threshold` — false near the
 * top or while scrolling up. Meant to drive a hide-on-scroll-down,
 * reveal-on-scroll-up header.
 */
export function useScrollDirection(threshold = 80): boolean {
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      const currentScrollY = window.scrollY;
      const goingDown = currentScrollY > lastScrollY.current;

      if (currentScrollY < threshold) {
        setHidden(false);
      } else {
        setHidden(goingDown);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return hidden;
}
