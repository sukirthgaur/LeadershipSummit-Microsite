import type { Metadata } from "next";
// import ItineraryBoard from "@/components/itinerary/ItineraryBoard";
import PageHeader from "@/components/ui/PageHeader";
// import { itineraryDays } from "@/data/itinerary";

export const metadata: Metadata = {
  title: "Itinerary | GCC Leadership Summit 2027",
  description:
    "An overview of the three days at the GCC Leadership Summit, bringing together leadership sessions, peer conversations and opportunities to exchange experiences on building and leading global capability centres.",
};

export default function ItineraryPage() {
  return (
    <>
      <PageHeader
        kicker="Itinerary"
        title="A shared perspective on what’s next."
        description="An overview of the three days at the GCC Leadership Summit, bringing together leadership sessions, peer conversations and opportunities to exchange experiences on building and leading global capability centres."
        action={
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-bright/40 bg-cyan-bright/10 px-5 py-2.5 text-micro font-semibold tracking-normal text-cyan-bright uppercase">
            <span className="h-2 w-2 rounded-full bg-cyan-bright" />
            ITINERARY COMING SOON
          </span>
        }
      />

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
    </>
  );
}
