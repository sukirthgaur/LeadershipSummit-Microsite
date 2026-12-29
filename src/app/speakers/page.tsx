import type { Metadata } from "next";
import Photo from "@/components/ui/Photo";
import { gallery } from "@/data/gallery";
// import CompanySpeakerGroup from "@/components/speakers/CompanySpeakerGroup";
// import { featuredSpeakerGroups, guestGroups } from "@/data/speakers";

export const metadata: Metadata = {
  title: "Guests and Speakers | GCC Leadership Summit 2027",
  description:
    "At the Summit, we’ll bring together experienced leaders, founders and industry voices to share the perspectives, experiences and lessons that come from building and leading global teams.",
};

export default function SpeakersPage() {
  return (
    <div className="bg-[#f6fafb]">
      {/* Hero + Coming Soon Card sharing the soft peach-to-aqua Figma backdrop */}
      <section className="hero-backdrop px-6 pt-36 pb-10 lg:pt-44 lg:pb-12">
        <div className="mx-auto max-w-[56rem] text-center">
          <p
            className="hero-enter mb-5 inline-flex items-center gap-2.5 text-micro font-semibold uppercase tracking-[0.16em] text-muted"
            style={{ "--d": 0 } as React.CSSProperties}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            GUESTS AND SPEAKERS
          </p>

          <h1
            className="hero-enter mx-auto max-w-[18ch] font-display text-[clamp(2.25rem,4.2vw,3.65rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-ink text-balance"
            style={{ "--d": 1 } as React.CSSProperties}
          >
            Leaders shaping what&apos;s next.
          </h1>

          <p
            className="hero-enter mx-auto mt-6 max-w-[58ch] text-[0.975rem] leading-[1.7] text-ink/75 sm:text-[1.05rem]"
            style={{ "--d": 2 } as React.CSSProperties}
          >
            The decisions leaders make as GCCs grow shape their direction, influence and
            contribution to the global enterprise. At the Summit, we&rsquo;ll bring together
            experienced leaders, founders and industry voices to share the perspectives,
            experiences and lessons that come from building and leading global teams.
          </p>
        </div>

        {/* Coming Soon Card */}
        <div className="hero-enter mx-auto mt-14 max-w-[74rem] lg:mt-16" style={{ "--d": 3 } as React.CSSProperties}>
          <div className="card-xl card-lift border border-teal-dark/8 bg-[linear-gradient(135deg,#fff8f4_0%,#f7fcfc_52%,#eaf7f8_100%)] px-6 py-20 text-center shadow-[0_20px_60px_rgba(24,57,68,0.06)] lg:py-24">
            <span
              className="accent-bar-breathe mx-auto mb-6 block h-1 w-9 rounded-full bg-accent"
              aria-hidden="true"
            />
            <h2 className="font-display text-[clamp(1.55rem,2.6vw,2.15rem)] font-semibold tracking-[-0.015em] text-ink text-balance">
              Guest and Speaker Details
            </h2>
            <p className="mt-2 text-micro font-semibold uppercase tracking-[0.18em] text-teal-base">
              Coming Soon
            </p>
            <p className="mx-auto mt-4 max-w-[44ch] text-[0.925rem] leading-[1.68] text-muted">
              The first group of invited speakers and participants will be introduced here as
              confirmations are finalised.
            </p>
          </div>
        </div>
      </section>

      {/* Full-width discussion photograph */}
      <section className="px-6 pt-2 pb-20 lg:pt-4 lg:pb-28">
        <div className="mx-auto max-w-[74rem]">
          <div className="card-xl card-lift img-in visible group relative aspect-[16/10] overflow-hidden border border-teal-dark/8 bg-white shadow-[0_18px_50px_rgba(24,57,68,0.06)] sm:aspect-[16/9]">
            <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
              <Photo
                shot={gallery.mosaic2}
                sizes="(max-width: 1024px) 92vw, 74rem"
                priority
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Previous summit speakers & guests (Odyssey 2026)
// export default function SpeakersPage() { ... }
