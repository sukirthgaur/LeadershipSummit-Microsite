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
      <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_62%_78%_at_0%_20%,rgba(248,194,162,0.52)_0%,rgba(248,194,162,0)_72%),radial-gradient(ellipse_62%_82%_at_100%_18%,rgba(145,216,226,0.58)_0%,rgba(145,216,226,0)_72%),linear-gradient(180deg,#f8fcfc_0%,#f3f9fa_45%,#f6fafb_100%)] px-6 pt-36 pb-20 lg:pt-44 lg:pb-28">
        <div className="mx-auto max-w-[52rem] text-center">
          <p className="fade-in visible mb-6 inline-flex items-center gap-2.5 text-micro font-semibold uppercase text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            FAQ
          </p>

          <h1 className="rise visible mx-auto max-w-[14ch] font-display text-display font-semibold uppercase tracking-tight text-ink">
            Everything you need to know.
          </h1>

          <p className="fade-in visible mx-auto mt-6 max-w-[52ch] text-lead text-ink/75">
            Before, during and after the Summit - the details that matter, grouped by topic. If
            something isn&apos;t covered here, reach out to the BOT Summit team and we&apos;ll be
            happy to help.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-[74rem] lg:mt-16">
          <FaqSection categories={faqCategories} />
        </div>
      </section>
    </div>
  );
}
