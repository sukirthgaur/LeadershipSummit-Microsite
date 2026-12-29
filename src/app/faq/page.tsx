import type { Metadata } from "next";
import FaqSection from "@/components/faq/FaqSection";
import { faqCategories } from "@/data/faq";

export const metadata: Metadata = {
  title: "FAQ | GCC Leadership Summit 2027",
  description:
    "Everything you need to know about GCC Leadership Summit 2027 — invitation and RSVP, programme and sessions, travel and visas, accommodation, and staying at Yaan, Udaipur.",
};

export default function FaqPage() {
  return (
    <div className="bg-[#f6fafb]">
      {/* Hero + Accordion overlapping the soft peach-to-aqua Figma backdrop */}
      <section className="hero-backdrop px-6 pt-36 pb-20 lg:pt-44 lg:pb-28">
        <div className="mx-auto max-w-[56rem] text-center">
          <p
            className="hero-enter mb-5 inline-flex items-center gap-2.5 text-micro font-semibold uppercase tracking-[0.16em] text-muted"
            style={{ "--d": 0 } as React.CSSProperties}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            FAQ
          </p>

          <h1
            className="hero-enter mx-auto max-w-[18ch] font-display text-[clamp(2.25rem,4.2vw,3.65rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-ink text-balance"
            style={{ "--d": 1 } as React.CSSProperties}
          >
            Everything you need to know.
          </h1>

          <p
            className="hero-enter mx-auto mt-6 max-w-[54ch] text-[0.975rem] leading-[1.7] text-ink/75 sm:text-[1.05rem]"
            style={{ "--d": 2 } as React.CSSProperties}
          >
            Before, during and after the Summit - the details that matter, grouped by topic. If
            something isn&apos;t covered here, reach out to the BOT Summit team and we&apos;ll be
            happy to help.
          </p>
        </div>

        <div className="hero-enter mx-auto mt-14 max-w-[74rem] lg:mt-16" style={{ "--d": 3 } as React.CSSProperties}>
          <FaqSection categories={faqCategories} />
        </div>
      </section>
    </div>
  );
}
