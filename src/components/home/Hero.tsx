import Link from "next/link";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <header id="hero" className="hero-backdrop">
      <div className="mx-auto flex min-h-[76svh] max-w-[80rem] flex-col items-center justify-center px-6 pt-36 pb-24 text-center lg:min-h-[80vh] lg:pt-44 lg:pb-32">
        <p
          className="hero-enter mb-6 inline-flex items-center gap-2.5 text-micro font-semibold uppercase tracking-[0.16em] text-muted"
          style={{ "--d": 0 } as React.CSSProperties}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          BOT CONSULTING PRESENTS
        </p>

        <h1
          className="hero-enter max-w-[16ch] font-display text-[clamp(2.55rem,5vw,4.3rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-ink text-balance"
          style={{ "--d": 1 } as React.CSSProperties}
        >
          GCC Leadership Summit 2027
        </h1>

        <p
          className="hero-enter mt-5 font-display text-[clamp(1.1rem,1.8vw,1.4rem)] leading-[1.35] font-medium text-teal-base"
          style={{ "--d": 2 } as React.CSSProperties}
        >
          Leading What&apos;s Next, Together.
        </p>

        <p
          className="hero-enter mt-3 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-muted"
          style={{ "--d": 3 } as React.CSSProperties}
        >
          19–21 February 2027 · Udaipur, India
        </p>

        <p
          className="hero-enter mt-6 max-w-[54ch] text-[0.975rem] leading-[1.7] text-ink/75 sm:text-[1.05rem]"
          style={{ "--d": 4 } as React.CSSProperties}
        >
          Bringing together founders, industry voices, partners and GCC leaders to share
          perspectives on the decisions, capabilities and leadership practices shaping the next
          chapter.
        </p>

        <div
          className="hero-enter mt-9 flex flex-wrap items-center justify-center gap-3.5"
          style={{ "--d": 5 } as React.CSSProperties}
        >
          <Button
            href="#experience"
            className="bg-teal-dark px-7 py-3.5 text-white shadow-[0_8px_24px_rgba(24,57,68,0.16)] hover:bg-teal-base"
          >
            Explore the Summit
          </Button>
          <Link
            href="/faq"
            className="inline-flex items-center rounded-full border border-teal-dark/15 bg-white px-7 py-3.5 text-small font-semibold text-ink shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-dark/35 hover:bg-panel-cyan/40"
          >
            Read the FAQs
          </Link>
        </div>
      </div>
    </header>
  );
}
