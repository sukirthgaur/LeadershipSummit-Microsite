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
      <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_62%_78%_at_0%_25%,rgba(248,194,162,0.52)_0%,rgba(248,194,162,0)_72%),radial-gradient(ellipse_62%_82%_at_100%_22%,rgba(145,216,226,0.58)_0%,rgba(145,216,226,0)_72%),linear-gradient(180deg,#f8fcfc_0%,#f3f9fa_60%,#f6fafb_100%)] px-6 pt-36 pb-10 lg:pt-44 lg:pb-12">
        <div className="mx-auto max-w-[54rem] text-center">
          <p className="fade-in visible mb-6 inline-flex items-center gap-2.5 text-micro font-semibold uppercase text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            GUESTS AND SPEAKERS
          </p>

          <h1 className="rise visible mx-auto max-w-[16ch] font-display text-display font-semibold uppercase tracking-tight text-ink">
            Leaders shaping what&apos;s next.
          </h1>

          <p className="fade-in visible mx-auto mt-6 max-w-[56ch] text-lead text-ink/75">
            The decisions leaders make as GCCs grow shape their direction, influence and
            contribution to the global enterprise. At the Summit, we&rsquo;ll bring together
            experienced leaders, founders and industry voices to share the perspectives,
            experiences and lessons that come from building and leading global teams.
          </p>
        </div>

        {/* Coming Soon Card */}
        <div className="mx-auto mt-14 max-w-[74rem] lg:mt-16">
          <div className="card-xl fade-in visible border border-teal-dark/8 bg-[linear-gradient(135deg,#fff8f4_0%,#f7fcfc_52%,#eaf7f8_100%)] px-6 py-20 text-center shadow-[0_20px_60px_rgba(24,57,68,0.06)] lg:py-28">
            <span
              className="mx-auto mb-6 block h-1 w-9 rounded-full bg-accent"
              aria-hidden="true"
            />
            <h2 className="font-display text-h2 font-semibold uppercase tracking-wide text-ink">
              Guest and Speaker Details
            </h2>
            <p className="mt-2 text-micro font-semibold uppercase tracking-[0.18em] text-teal-base">
              Coming Soon
            </p>
            <p className="mx-auto mt-5 max-w-[44ch] text-small leading-relaxed text-muted lg:text-[0.95rem]">
              The first group of invited speakers and participants will be introduced here as
              confirmations are finalised.
            </p>
          </div>
        </div>
      </section>

      {/* Full-width discussion photograph */}
      <section className="px-6 pt-2 pb-20 lg:pt-4 lg:pb-28">
        <div className="mx-auto max-w-[74rem]">
          <div className="card-xl img-in visible group relative aspect-[16/10] overflow-hidden border border-teal-dark/8 bg-white shadow-[0_18px_50px_rgba(24,57,68,0.06)] sm:aspect-[16/9]">
            <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
              <Photo
                shot={gallery.mosaic2}
                sizes="(max-width: 1024px) 92vw, 74rem"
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
