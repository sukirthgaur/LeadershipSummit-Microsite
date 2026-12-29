import type { Metadata } from "next";
import { Icon } from "@/components/ui/Icon";
import Photo from "@/components/ui/Photo";
import { gallery } from "@/data/gallery";
import { ITINERARY_CATEGORIES, itineraryDays } from "@/data/itinerary";

export const metadata: Metadata = {
  title: "Itinerary | GCC Leadership Summit 2027",
  description:
    "An overview of the three days at the GCC Leadership Summit, bringing together leadership sessions, peer conversations and opportunities to exchange experiences on building and leading global capability centres.",
};

export default function ItineraryPage() {
  return (
    <div className="bg-[#f6fafb]">
      {/* Hero + Three-day Programme Outline sharing the soft peach-to-aqua Figma backdrop */}
      <section className="hero-backdrop px-6 pt-36 pb-12 lg:pt-44 lg:pb-16">
        <div className="mx-auto max-w-[56rem] text-center">
          <p
            className="hero-enter mb-5 inline-flex items-center gap-2.5 text-micro font-semibold uppercase tracking-[0.16em] text-muted"
            style={{ "--d": 0 } as React.CSSProperties}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            ITINERARY
          </p>

          <h1
            className="hero-enter mx-auto max-w-[20ch] font-display text-[clamp(2.25rem,4.2vw,3.65rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-ink text-balance"
            style={{ "--d": 1 } as React.CSSProperties}
          >
            A shared perspective on what&apos;s next.
          </h1>

          <p
            className="hero-enter mx-auto mt-6 max-w-[56ch] text-[0.975rem] leading-[1.7] text-ink/75 sm:text-[1.05rem]"
            style={{ "--d": 2 } as React.CSSProperties}
          >
            An overview of the three days at the GCC Leadership Summit, bringing together
            leadership sessions, peer conversations and opportunities to exchange experiences on
            building and leading global capability centres.
          </p>

          <p
            className="hero-enter mt-4 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-muted"
            style={{ "--d": 3 } as React.CSSProperties}
          >
            19–21 February 2027 · YAAN Wellness Retreat Resort, Udaipur, India
          </p>
        </div>

        {/* Three-day schedule cards */}
        <div
          className="hero-enter mx-auto mt-14 max-w-[74rem] lg:mt-16"
          style={{ "--d": 4 } as React.CSSProperties}
        >
          <div className="grid items-start gap-6 lg:grid-cols-3">
            {itineraryDays.map((day, dayIndex) => (
              <section
                key={day.label}
                className="card-xl card-lift overflow-hidden border border-teal-dark/8 bg-white shadow-[0_18px_50px_rgba(24,57,68,0.06)]"
              >
                <header
                  className={`border-b border-teal-dark/10 px-6 py-5 ${
                    dayIndex === 1
                      ? "bg-[linear-gradient(135deg,#e8f6f7_0%,#f7fcfc_100%)]"
                      : "bg-[linear-gradient(135deg,#fff8f4_0%,#f8fcfc_100%)]"
                  }`}
                >
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-teal-mid">
                    {day.label}
                  </p>
                  <h2 className="mt-1 font-display text-[1.18rem] font-semibold tracking-[-0.015em] text-ink">
                    {day.date}
                  </h2>
                </header>

                <ul className="divide-y divide-teal-dark/8 px-5 py-2">
                  {day.entries.map((entry, rowIndex) => {
                    const category = ITINERARY_CATEGORIES[entry.category];
                    return (
                      <li
                        key={`${entry.time}-${entry.label}-${rowIndex}`}
                        className="row-in visible flex items-start gap-3.5 py-4"
                        style={{ "--i": rowIndex } as React.CSSProperties}
                      >
                        <span
                          className={`icon-tile mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center ${category.tile}`}
                        >
                          <Icon name={entry.icon} size={15} />
                          <span className="sr-only">{category.label}</span>
                        </span>

                        <div className="min-w-0">
                          <p className="font-display text-[0.72rem] font-semibold tracking-normal text-teal-mid tabular-nums">
                            {entry.time}
                          </p>
                          <h3 className="mt-0.5 text-[0.9rem] font-semibold leading-snug text-ink">
                            {entry.label}
                          </h3>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>

          <p className="mt-6 text-center text-[0.8rem] text-muted">
            Programme outline — confirmed attendees will receive final session timings and
            participation details early in January 2027.
          </p>
        </div>
      </section>

      {/* Full-width group photograph */}
      <section className="px-6 pt-4 pb-20 lg:pt-6 lg:pb-28">
        <div className="mx-auto max-w-[74rem]">
          <div className="card-xl card-lift img-in visible group relative aspect-[16/10] overflow-hidden border border-teal-dark/8 bg-white shadow-[0_18px_50px_rgba(24,57,68,0.06)] sm:aspect-[16/9]">
            <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
              <Photo
                shot={gallery.mosaic8}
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
