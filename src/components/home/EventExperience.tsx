import LeadershipCards, { type LeadershipCardItem } from "@/components/home/LeadershipCards";
import { gallery } from "@/data/gallery";
import { pillarFillers, pillars } from "@/data/pillars";

export default function EventExperience() {
  const items: LeadershipCardItem[] = pillars.map((pillar) => ({
    ...pillar,
    shot: gallery[pillar.image],
  }));

  const galleryShots = pillarFillers.map((key) => gallery[key]);

  return (
    <section id="experience" className="py-24 lg:py-32 scroll-mt-16">
      <div className="mx-auto max-w-[74rem] px-6">
        <div className="mx-auto mb-14 max-w-[44rem] text-center lg:mb-16">
          <p className="fade-in visible mb-4 inline-flex items-center gap-2.5 text-micro font-semibold uppercase tracking-[0.16em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            THE LEADERSHIP EXPERIENCE
          </p>
          <h2 className="rise visible font-display text-[clamp(1.85rem,3.3vw,2.65rem)] leading-[1.15] font-semibold tracking-[-0.02em] text-ink text-balance">
            Five areas of leadership development.
          </h2>
        </div>

        <LeadershipCards items={items} galleryShots={galleryShots} />
      </div>
    </section>
  );
}
