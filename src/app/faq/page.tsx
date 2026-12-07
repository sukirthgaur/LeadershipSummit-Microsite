import type { Metadata } from "next";
import FaqSection from "@/components/faq/FaqSection";
import PageHeader from "@/components/ui/PageHeader";
import { faqCategories } from "@/data/faq";

export const metadata: Metadata = {
  title: "FAQ | GCC Leadership Summit 2027",
  description:
    "Everything you need to know about GCC Leadership Summit 2027 — invitation and RSVP, programme and sessions, travel and visas, accommodation, and staying at Yaan, Udaipur.",
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        kicker="Frequently Asked Questions"
        title="Everything you need to know."
        description="Before, during and after the Summit - the details that matter, grouped by topic. If something isn't covered here, reach out to the BOT Summit team and we'll be happy to help."
      />

      <div className="mx-auto max-w-[80rem] px-6 py-20 lg:py-28">
        <FaqSection categories={faqCategories} />
      </div>
    </>
  );
}
