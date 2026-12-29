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
    <div className="bg-[#f6fafb]">
      {/* Hero + Coming Soon Card sharing the soft peach-to-aqua Figma backdrop */}
      <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_62%_78%_at_0%_25%,rgba(248,194,162,0.52)_0%,rgba(248,194,162,0)_72%),radial-gradient(ellipse_62%_82%_at_100%_22%,rgba(145,216,226,0.58)_0%,rgba(145,216,226,0)_72%),linear-gradient(180deg,#f8fcfc_0%,#f3f9fa_60%,#f6fafb_100%)] px-6 pt-36 pb-10 lg:pt-44 lg:pb-12">
        <div className="mx-auto max-w-[54rem] text-center">
          <p className="fade-in visible mb-6 inline-flex items-center gap-2.5 text-micro font-semibold uppercase text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            SESSIONS
          </p>

          <h1 className="rise visible mx-auto max-w-[16ch] font-display text-display font-semibold uppercase tracking-tight text-ink">
            Leadership Development Sessions
          </h1>

          <p className="fade-in visible mx-auto mt-6 max-w-[56ch] text-lead text-ink/75">
            Across three days, the Summit will bring together perspectives, practical learning and
            leadership experiences around the capabilities required to build and lead growing Global
            Capability Centres. The sessions will explore five key areas, from adapting leadership
            approaches and developing talent to building ownership and leading teams in the AI era.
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
              Session Details
            </h2>
            <p className="mt-2 text-micro font-semibold uppercase tracking-[0.18em] text-teal-base">
              Coming Soon
            </p>
            <p className="mx-auto mt-5 max-w-[44ch] text-small leading-relaxed text-muted lg:text-[0.95rem]">
              The detailed schedule will be shared with confirmed attendees.
            </p>
          </div>
        </div>
      </section>

      {/* Five leadership development tracks overview list */}
      <section className="px-6 pt-4 pb-20 lg:pt-6 lg:pb-28">
        <div className="mx-auto max-w-[74rem] border-t border-teal-dark/10">
          {pillars.map((track, index) => (
            <div
              key={track.label}
              className={`row-in visible grid grid-cols-1 gap-3 border-b border-teal-dark/10 px-4 py-8 transition-colors duration-300 hover:bg-panel-cyan/45 sm:px-6 lg:grid-cols-[5rem_1.2fr_1.4fr] lg:items-start lg:gap-8 lg:py-9 ${
                index % 2 === 0
                  ? "bg-[linear-gradient(90deg,#e8f6f7_0%,#f3fafb_45%,#f6fafb_100%)]"
                  : "bg-transparent"
              }`}
              style={{ "--i": index } as React.CSSProperties}
            >
              <span className="text-micro font-semibold tracking-wider text-teal-mid">
                {track.label}
              </span>
              <h3 className="font-display text-h3 font-semibold uppercase tracking-tight text-ink">
                {track.title}
              </h3>
              <p className="max-w-[52ch] text-small leading-relaxed text-muted">
                {track.body}
              </p>
            </div>
          ))}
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
