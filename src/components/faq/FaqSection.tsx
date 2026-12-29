"use client";

import { useEffect } from "react";
import type { FaqCategory } from "@/types";

type Props = {
  categories: FaqCategory[];
};

const toId = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export default function FaqSection({ categories }: Props) {
  useEffect(() => {
    const syncHash = () => {
      const id = window.location.hash.slice(1);
      if (!id) return;
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement) {
        el.open = true;
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  return (
    <div className="card-xl overflow-hidden border border-teal-dark/8 bg-white shadow-[0_20px_60px_rgba(24,57,68,0.06)] divide-y divide-teal-dark/10">
      {categories.map((category, index) => (
        <details
          key={category.title}
          id={toId(category.title)}
          open={index === 0}
          className="group scroll-mt-24 bg-white transition-colors duration-300 open:bg-[linear-gradient(135deg,#eef9fa_0%,#f7fcfc_100%)]"
        >
          <summary className="flex cursor-pointer list-none items-center gap-4 px-6 py-5 sm:px-8 sm:py-6 [&::-webkit-details-marker]:hidden">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-cyan-bright transition-all duration-300 group-open:scale-110 group-open:bg-accent group-hover:bg-accent"
            />
            <h2 className="flex-1 font-display text-[1.08rem] leading-[1.3] font-semibold tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-teal-mid sm:text-[1.22rem]">
              {category.title}
            </h2>
            <span
              aria-hidden="true"
              className="text-base text-muted transition-transform duration-300 group-open:rotate-180"
            >
              &darr;
            </span>
          </summary>

          <div className="faq-panel px-6 pb-8 sm:pl-14 sm:pr-10">
            {category.questions.map((entry) => (
              <div key={entry.question} className="mt-8 first:mt-0">
                <h3 className="mb-2 text-small font-semibold text-ink">{entry.question}</h3>
                <div
                  className={
                    entry.layout === "cols" ? "grid gap-x-10 gap-y-2 sm:grid-cols-2" : undefined
                  }
                >
                  {entry.answers.map((answer) => (
                    <p key={answer.text} className="max-w-[68ch] text-small leading-relaxed text-muted">
                      {answer.label && (
                        <span className="mt-4 block text-micro font-semibold uppercase text-ink">
                          {answer.label}
                        </span>
                      )}
                      {answer.href ? (
                        <a
                          href={answer.href}
                          {...(answer.href.startsWith("http")
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                          className="font-semibold text-teal-mid underline decoration-teal-mid/30 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                        >
                          {answer.text}
                        </a>
                      ) : (
                        answer.text
                      )}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
