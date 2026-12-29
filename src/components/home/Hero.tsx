import Link from "next/link";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <header
      id="hero"
      className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_62%_78%_at_0%_48%,rgba(248,194,162,0.58)_0%,rgba(248,194,162,0)_72%),radial-gradient(ellipse_62%_82%_at_100%_42%,rgba(145,216,226,0.62)_0%,rgba(145,216,226,0)_72%),linear-gradient(180deg,#f8fcfc_0%,#f3f9fa_75%,#f6fafb_100%)]"
    >
      <div className="mx-auto flex min-h-[78svh] max-w-[80rem] flex-col items-center justify-center px-6 pt-36 pb-24 text-center lg:min-h-[82vh] lg:pt-44 lg:pb-32">
        <p className="fade-in visible mb-7 inline-flex items-center gap-2.5 text-micro font-semibold uppercase text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          BOT CONSULTING PRESENTS
        </p>

        <h1 className="rise visible max-w-[14ch] font-display text-display font-semibold uppercase tracking-tight text-ink">
          GCC Leadership Summit 2027
        </h1>

        <p className="fade-in visible mt-6 font-display text-h3 font-medium text-teal-base">
          Leading What&apos;s Next, Together.
        </p>

        <p className="fade-in visible mt-3 text-micro font-medium uppercase tracking-[0.14em] text-muted">
          19–21 February 2027 · Udaipur, India
        </p>

        <p className="fade-in visible mt-6 max-w-[54ch] text-lead text-ink/75">
          Bringing together founders, industry voices, partners and GCC leaders to share
          perspectives on the decisions, capabilities and leadership practices shaping the next
          chapter.
        </p>

        <div className="fade-in visible mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button
            href="#experience"
            className="bg-teal-dark px-7 py-3.5 text-white hover:bg-teal-base"
          >
            Explore the Summit
          </Button>
          <Link
            href="/faq"
            className="inline-flex items-center rounded-full border border-teal-dark/15 bg-white px-7 py-3.5 text-small font-semibold text-ink shadow-sm transition-colors duration-300 hover:border-teal-dark/35 hover:bg-panel-cyan/40"
          >
            Read the FAQs
          </Link>
        </div>
      </div>
    </header>
  );
}
