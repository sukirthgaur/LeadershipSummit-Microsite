import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
// import CompanySpeakerGroup from "@/components/speakers/CompanySpeakerGroup";
// import { featuredSpeakerGroups, guestGroups } from "@/data/speakers";

export const metadata: Metadata = {
  title: "Guests and Speakers | GCC Leadership Summit 2027",
  description:
    "At the Summit, we’ll bring together experienced leaders, founders and industry voices to share the perspectives, experiences and lessons that come from building and leading global teams.",
};

export default function SpeakersPage() {
  return (
    <>
      <PageHeader
        kicker="GUESTS AND SPEAKERS"
        title="Leaders shaping what’s next."
        description="The decisions leaders make as GCCs grow shape their direction, influence and contribution to the global enterprise. At the Summit, we’ll bring together experienced leaders, founders and industry voices to share the perspectives, experiences and lessons that come from building and leading global teams."
        action={
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-bright/40 bg-cyan-bright/10 px-5 py-2.5 text-micro font-semibold tracking-normal text-cyan-bright uppercase">
            <span className="h-2 w-2 rounded-full bg-cyan-bright" />
            GUEST AND SPEAKER DETAILS COMING SOON
          </span>
        }
      />
    </>
  );
}

// Previous summit speakers & guests (Odyssey 2026)
// export default function SpeakersPage() { ... }
