import Button from "@/components/ui/Button";

export default function AgendaTeaser() {
  return (
    <section
      id="agenda"
      className="relative my-8 border-y border-orange-bright/15 bg-[linear-gradient(135deg,#fff8f2_0%,#feeede_50%,#fdeadf_100%)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[80rem] px-6">
        <div className="max-w-[42rem]">
          <p className="fade-in visible text-micro font-semibold uppercase tracking-wider text-orange-deep">
            PARTICIPANTS &amp; SPEAKERS
          </p>
          <h3 className="rise visible mt-4 font-display text-h2 text-ink">
            The people shaping the leadership conversation.
          </h3>
          <p className="fade-in visible mt-5 text-body text-ink/80 leading-relaxed">
            Founders, partners, advisors and GCC leaders come together to examine the realities of
            scaling, leadership capacity, ownership and trust.
          </p>
          <p className="fade-in visible mt-4 text-body text-ink/80 leading-relaxed">
            The first group of invited speakers and participants will be introduced here as
            confirmations are finalised.
          </p>
          <div className="fade-in visible mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button href="/speakers" className="rounded-full">
              Meet the Participants
            </Button>
            <Button
              href="/sessions"
              variant="quiet"
              className="rounded-full text-ink border-ink/30 hover:border-ink hover:bg-ink/5"
            >
              Explore the Sessions
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
