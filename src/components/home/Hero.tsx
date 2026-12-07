import Button from "@/components/ui/Button";
import { gallery } from "@/data/gallery";

export default function Hero() {
  return (
    <header id="hero" className="relative isolate">
      {/*
        The one asset that is unarguably real: footage of the actual event, now the ground
        the headline stands on rather than a panel beside it. `isolate` keeps the -z-10
        inside this header.

        Keep `id="hero-video"`: PageScripts pauses it for prefers-reduced-motion by that id.

        `brightness-[.45]` in place of a tinted overlay: dimming the footage itself keeps its
        own colour, where a teal scrim washed it. The filter applies to the poster frame too,
        so autoplay-blocked visitors get the same contrast. This one number is the only dial —
        raise it and the cream headline starts to lose the frame's bright areas.
      */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <video
          id="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={gallery.heroStill.src ?? undefined}
          aria-label={gallery.heroStill.alt}
          className="h-full w-full object-cover object-[center_35%] brightness-[.45]"
        >
          <source src="/assets/hero.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="mx-auto flex min-h-[85svh] max-w-[80rem] flex-col justify-center px-6 pt-32 pb-16 lg:min-h-[94vh] lg:pt-40 lg:pb-20">
        <div>
          <p className="fade-in visible mb-8 text-micro font-semibold uppercase text-cyan-soft">
            BOT CONSULTING PRESENTS
          </p>

          <h1 className="rise visible font-display text-display text-cream">
            GCC Leadership Summit{" "}
            <span className="italic text-orange-soft">2027</span>
          </h1>

          <p className="fade-in visible mt-6 font-display text-h3 text-cyan-soft">
            Leading What&apos;s Next, Together.
          </p>

          {/* Two lead paragraphs, so the second sits at mt-4 rather than mt-6: the pair
              should read as one block under the date, not as two unrelated taglines. */}
          <p className="fade-in visible mt-6 max-w-[46ch] text-lead text-cream/80">
            19–21 February 2027 · Udaipur, India
          </p>

          <p className="fade-in visible mt-4 max-w-[46ch] text-lead text-cream/80">
            Bringing together founders, industry voices, partners and GCC leaders to share perspectives on the decisions, capabilities and leadership practices shaping the next chapter.
          </p>

          <div className="fade-in visible mt-10 flex flex-wrap items-center gap-4">
            <Button href="#experience">Explore the Summit</Button>
          </div>
        </div>
      </div>
    </header>
  );
}
