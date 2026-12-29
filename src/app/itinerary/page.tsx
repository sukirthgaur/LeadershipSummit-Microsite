import type { Metadata } from "next";
import Photo from "@/components/ui/Photo";
import { gallery } from "@/data/gallery";
// import ItineraryBoard from "@/components/itinerary/ItineraryBoard";
// import { itineraryDays } from "@/data/itinerary";

export const metadata: Metadata = {
  title: "Itinerary | GCC Leadership Summit 2027",
  description:
    "An overview of the three days at the GCC Leadership Summit, bringing together leadership sessions, peer conversations and opportunities to exchange experiences on building and leading global capability centres.",
};

export default function ItineraryPage() {
  return (
    <div className="bg-[#f6fafb]">
      {/* Hero + Coming Soon Card sharing the soft peach-to-aqua Figma backdrop */}
      <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_62%_78%_at_0%_25%,rgba(248,194,162,0.52)_0%,rgba(248,194,162,0)_72%),radial-gradient(ellipse_62%_82%_at_100%_22%,rgba(145,216,226,0.58)_0%,rgba(145,216,226,0)_72%),linear-gradient(180deg,#f8fcfc_0%,#f3f9fa_60%,#f6fafb_100%)] px-6 pt-36 pb-10 lg:pt-44 lg:pb-12">
        <div className="mx-auto max-w-[52rem] text-center">
          <p className="fade-in visible mb-6 inline-flex items-center gap-2.5 text-micro font-semibold uppercase text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            ITINERARY
          </p>

          <h1 className="rise visible mx-auto max-w-[16ch] font-display text-display font-semibold uppercase tracking-tight text-ink">
            A shared perspective on what&apos;s next.
          </h1>

          <p className="fade-in visible mx-auto mt-6 max-w-[54ch] text-lead text-ink/75">
            An overview of the three days at the GCC Leadership Summit, bringing together
            leadership sessions, peer conversations and opportunities to exchange experiences on
            building and leading global capability centres.
          </p>

          <p className="fade-in visible mt-4 text-micro font-medium uppercase tracking-[0.14em] text-muted">
            19–21 February 2027 · Yaan, Udaipur, India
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
              Itinerary
            </h2>
            <p className="mt-2 text-micro font-semibold uppercase tracking-[0.18em] text-teal-base">
              Coming Soon
            </p>
            <p className="mx-auto mt-5 max-w-[44ch] text-small leading-relaxed text-muted lg:text-[0.95rem]">
              The detailed itinerary, session timings and participation information will be shared
              with confirmed attendees.
            </p>
          </div>
        </div>
      </section>

      {/* Full-width group photograph */}
      <section className="px-6 pt-2 pb-20 lg:pt-4 lg:pb-28">
        <div className="mx-auto max-w-[74rem]">
          <div className="card-xl img-in visible group relative aspect-[16/10] overflow-hidden border border-teal-dark/8 bg-white shadow-[0_18px_50px_rgba(24,57,68,0.06)] sm:aspect-[16/9]">
            <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
              <Photo
                shot={gallery.mosaic8}
                sizes="(max-width: 1024px) 92vw, 74rem"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Previous summit itinerary (Odyssey 2026)
      <div className="mx-auto max-w-[80rem] px-6 py-20 lg:py-28">
        <figure className="fade-in visible mb-20 max-w-[34rem]">
          <blockquote className="font-display text-h2 text-ink italic">
            From Jaipur to the world.
          </blockquote>
          <figcaption className="mt-4 text-micro font-semibold uppercase text-accent">
            Powered by People, Platform, Proof
          </figcaption>
        </figure>

        <ItineraryBoard days={itineraryDays} />
      </div>
      */}
    </div>
  );
}
