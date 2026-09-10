"use client";

import { useEffect } from "react";

export default function HashScroll() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    let cancelled = false;
    // Wait for fonts so direct section links use the final heading position.
    void document.fonts.ready.then(() => {
      if (!cancelled && window.location.hash === hash) {
        document
          .getElementById(hash.slice(1))
          ?.scrollIntoView({ behavior: "instant", block: "start" });
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
