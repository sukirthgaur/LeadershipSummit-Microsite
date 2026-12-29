import type { Metadata } from "next";
import { pillars } from "@/data/pillars";
// import SessionsClient from "@/components/sessions/SessionsClient";
// import { supabaseAdmin, isSupabaseConfigured } from "@/lib/supabase/admin";
// import { computeSessionAvailability, groupSessionsBySlot, DEFAULT_BREAKOUT_SESSIONS } from "@/lib/supabase/helpers";
// import type { DbSession, GroupedSessionSlot } from "@/types/database";

export const metadata: Metadata = {
  title: "Sessions | GCC Leadership Summit 2027",
  description:
    "Across three days, the Summit will bring together perspectives, practical learning and leadership experiences around the capabilities required to build and lead growing Global Capability Centres.",
};

export default function SessionsPage() {
  return (
    <div>
      {/* Hero + Coming Soon Card over the fixed gradient backdrop */}
      <section className="hero-backdrop px-6 pt-36 pb-10 lg:pt-44 lg:pb-12">
        <div className="mx-auto max-w-[56rem] text-center">
          <p
            className="hero-enter mb-5 inline-flex items-center gap-2.5 text-micro font-semibold uppercase tracking-[0.16em] text-muted"
            style={{ "--d": 0 } as React.CSSProperties}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            SESSIONS
          </p>

          <h1
            className="hero-enter mx-auto max-w-[20ch] font-display text-[clamp(2.25rem,4.2vw,3.65rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-ink text-balance"
            style={{ "--d": 1 } as React.CSSProperties}
          >
            Leadership Development Sessions
          </h1>

          <p
            className="hero-enter mx-auto mt-6 max-w-[58ch] text-[0.975rem] leading-[1.7] text-ink/75 sm:text-[1.05rem]"
            style={{ "--d": 2 } as React.CSSProperties}
          >
            Across three days, the Summit will bring together perspectives, practical learning and
            leadership experiences around the capabilities required to build and lead growing Global
            Capability Centres. The sessions will explore five key areas, from adapting leadership
            approaches and developing talent to building ownership and leading teams in the AI era.
          </p>

          <p
            className="hero-enter mt-4 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-muted"
            style={{ "--d": 3 } as React.CSSProperties}
          >
            19–21 February 2027 · Yaan, Udaipur, India
          </p>
        </div>

        {/* Coming Soon Card */}
        <div className="hero-enter mx-auto mt-14 max-w-[74rem] lg:mt-16" style={{ "--d": 4 } as React.CSSProperties}>
          <div className="card-xl card-lift border border-teal-dark/8 bg-[linear-gradient(135deg,#fff8f4_0%,#f7fcfc_52%,#eaf7f8_100%)] px-6 py-20 text-center shadow-[0_20px_60px_rgba(24,57,68,0.06)] lg:py-24">
            <span
              className="accent-bar-breathe mx-auto mb-6 block h-1 w-9 rounded-full bg-accent"
              aria-hidden="true"
            />
            <h2 className="font-display text-[clamp(1.55rem,2.6vw,2.15rem)] font-semibold tracking-[-0.015em] text-ink">
              Session Details
            </h2>
            <p className="mt-2 text-micro font-semibold uppercase tracking-[0.18em] text-teal-base">
              Coming Soon
            </p>
            <p className="mx-auto mt-4 max-w-[44ch] text-[0.925rem] leading-[1.68] text-muted">
              The detailed schedule will be shared with confirmed attendees.
            </p>
          </div>
        </div>
      </section>

      {/* Five leadership development tracks table card */}
      <section className="px-6 pt-4 pb-20 lg:pt-6 lg:pb-28">
        <div className="card-xl card-lift mx-auto max-w-[74rem] overflow-hidden border border-teal-dark/8 bg-white shadow-[0_20px_60px_rgba(24,57,68,0.06)]">
          <div className="divide-y divide-teal-dark/8">
            {pillars.map((track, index) => (
              <div
                key={track.label}
                className={`row-in visible group grid grid-cols-1 gap-4 px-6 py-7 transition-colors duration-300 hover:bg-panel-cyan/45 sm:px-8 lg:grid-cols-[4.5rem_1.2fr_1.4fr] lg:items-center lg:gap-8 lg:py-8 ${
                  index % 2 === 0 ? "bg-white" : "bg-[#f2f9fa]"
                }`}
                style={{ "--i": index } as React.CSSProperties}
              >
                <div>
                  <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full border border-teal-dark/15 bg-panel-cyan/70 px-2.5 text-micro font-semibold tracking-normal text-teal-dark transition-colors duration-300 group-hover:border-teal-dark group-hover:bg-teal-dark group-hover:text-white">
                    {track.label}
                  </span>
                </div>
                <h3 className="font-display text-[clamp(1.08rem,1.5vw,1.28rem)] leading-[1.28] font-semibold tracking-[-0.015em] text-ink transition-transform duration-300 group-hover:translate-x-0.5">
                  {track.title}
                </h3>
                <p className="max-w-[52ch] text-[0.925rem] leading-[1.68] text-muted">
                  {track.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Previous summit sessions (Odyssey 2026)
      <div className="mx-auto max-w-[80rem] px-6 py-12 lg:py-20">
        <SessionsClient initialSlots={initialSlots} />
      </div>
      */}
    </div>
  );
}
