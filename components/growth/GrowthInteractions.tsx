"use client";

import { useEffect } from "react";
import { trackGoogleEvent } from "@/data/google-analytics";

export function GrowthInteractions({ resources }: { resources: string[] }) {
  useEffect(() => {
    const main = document.querySelector("[data-growth-overview]");
    if (!main) return;
    const allowed = new Set(resources);
    const click = (event: Event) => {
      if (!(event.target instanceof Element)) return;
      const question = event.target.closest(
        '[data-editorial-faq="growth"] [data-faq-item] button',
      );
      if (question) {
        const questions = [
          ...main.querySelectorAll(
            '[data-editorial-faq="growth"] [data-faq-item] button',
          ),
        ];
        const index = questions.indexOf(question);
        if (index >= 0)
          trackGoogleEvent("growth_engine_faq_interaction", {
            question_index: index + 1,
          });
      }
      const href = event.target
        .closest<HTMLAnchorElement>("a[href]")
        ?.getAttribute("href");
      if (href && allowed.has(href))
        trackGoogleEvent("growth_engine_resource_click", { destination: href });
    };
    main.addEventListener("click", click);
    return () => main.removeEventListener("click", click);
  }, [resources]);
  return null;
}
