"use client";

import { useRef } from "react";
import { useInView, type UseInViewOptions } from "framer-motion";

export function useScrollInView(options?: UseInViewOptions) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px", ...options });
  return { ref, inView };
}
