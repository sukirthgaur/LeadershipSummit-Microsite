import AgendaTeaser from "@/components/home/AgendaTeaser";
import EventExperience from "@/components/home/EventExperience";
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import Travel from "@/components/home/Travel";
import { gallery } from "@/data/gallery";

export default function HomePage() {
  return (
    <div className="bg-[#f6fafb]">
      <Hero />
      <Stats />
      <EventExperience />
      <AgendaTeaser />
      <Travel shot={gallery.mosaic8} />
    </div>
  );
}
