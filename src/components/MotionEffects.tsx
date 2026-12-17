"use client";

import { useEffect } from "react";

export default function MotionEffects() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const elements = new Set<HTMLElement>();
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          element.dataset.revealState = "visible";
          revealObserver.unobserve(element);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
    );

    const observe = (element: HTMLElement) => {
      if (element.dataset.revealBound === "true") return;
      element.dataset.revealBound = "true";
      element.dataset.revealState = "pending";
      elements.add(element);
      revealObserver.observe(element);
    };

    const findRevealElements = (node: Node) => {
      if (!(node instanceof HTMLElement)) return;
      if (node.matches("[data-reveal]")) observe(node);
      node.querySelectorAll<HTMLElement>("[data-reveal]").forEach(observe);
    };

    document.documentElement.dataset.motionReady = "true";
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach(observe);

    const mutationObserver = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach(findRevealElements);
      }
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      revealObserver.disconnect();
      delete document.documentElement.dataset.motionReady;
      elements.forEach((element) => {
        delete element.dataset.revealBound;
        if (element.dataset.revealState === "pending") {
          delete element.dataset.revealState;
        }
      });
    };
  }, []);

  return null;
}
