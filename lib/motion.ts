"use client";

import { useEffect, useState, type RefObject } from "react";

/** Nutzer möchte weniger Bewegung */
export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Desktop mit voller Inszenierung (gleiche Bedingung wie die Klasse html.motion im <head>; nur Startseite verwenden) */
export const motionDesktop = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches;

/** true, sobald das Element einmal ausreichend sichtbar war (danach bleibt es true) */
export function useInViewOnce(ref: RefObject<Element>, threshold = 0.35, enabled = true, rootMargin = "0px") {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!enabled || seen || !el) return;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold, enabled, seen, rootMargin]);
  return seen;
}

/** true ab 1024 px Breite (erst nach dem Laden bekannt; vorher false) */
export function useDesktop() {
  const [d, setD] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setD(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return d;
}
