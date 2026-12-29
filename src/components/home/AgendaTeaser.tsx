import Link from "next/link";
import Button from "@/components/ui/Button";

export default function AgendaTeaser() {
  return (
    <section id="agenda" className="px-6 py-8 lg:py-12">
      <div className="card-xl relative mx-auto max-w-[74rem] overflow-hidden bg-[radial-gradient(ellipse_60%_70%_at_95%_95%,rgba(42,138,138,0.55)_0%,rgba(24,57,68,0)_70%),radial-gradient(ellipse_45%_55%_at_10%_10%,rgba(25,75,88,0.5)_0%,rgba(16,45,52,0)_70%),linear-gradient(135deg,#0f2d36_0%,#153b46_50%,#184f57_100%)] px-6 py-20 text-center text-white shadow-[0_24px_70px_rgba(16,45,52,0.18)] sm:px-12 lg:py-24">
        <div className="relative mx-auto max-w-[46rem]">
          <p className="fade-in visible inline-flex items-center gap-2.5 text-micro font-semibold uppercase tracking-[0.16em] text-cyan-soft/90">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            PARTICIPANTS &amp; SPEAKERS
          </p>
          <h2 className="rise visible mx-auto mt-5 max-w-[20ch] font-display text-[clamp(1.85rem,3.4vw,2.85rem)] leading-[1.15] font-semibold tracking-[-0.02em] text-white text-balance">
            The people shaping the leadership conversation.
          </h2>
          <p className="fade-in visible mx-auto mt-5 max-w-[54ch] text-[0.975rem] leading-[1.7] text-cream/80 sm:text-[1.02rem]">
            Founders, partners, advisors and GCC leaders come together to examine the realities of
            scaling, leadership capacity, ownership and trust.
          </p>
          <p className="fade-in visible mx-auto mt-3 max-w-[48ch] text-small leading-relaxed text-cream/65">
            The first group of invited speakers and participants will be introduced here as
            confirmations are finalised.
          </p>
          <div className="fade-in visible mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Button
              href="/speakers"
              className="bg-[#d6f2f5] px-7 py-3.5 text-[#102d34] hover:bg-cyan-soft"
            >
              Meet the Participants
            </Button>
            <Link
              href="/sessions"
              className="inline-flex items-center rounded-full border border-white/25 bg-transparent px-7 py-3.5 text-small font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/55 hover:bg-white/10"
            >
              Explore the Sessions
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
