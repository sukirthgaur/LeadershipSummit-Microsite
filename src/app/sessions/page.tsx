import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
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
    <>
      <PageHeader
        kicker="Sessions"
        title="Leadership Development Sessions"
        description="Across three days, the Summit will bring together perspectives, practical learning and leadership experiences around the capabilities required to build and lead growing Global Capability Centres. The sessions will explore five key areas, from adapting leadership approaches and developing talent to building ownership and leading teams in the AI era."
        action={
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-bright/40 bg-cyan-bright/10 px-5 py-2.5 text-micro font-semibold tracking-normal text-cyan-bright uppercase">
            <span className="h-2 w-2 rounded-full bg-cyan-bright" />
            SESSION DETAILS COMING SOON
          </span>
        }
      />

      {/* Previous summit sessions (Odyssey 2026)
      <div className="mx-auto max-w-[80rem] px-6 py-12 lg:py-20">
        <SessionsClient initialSlots={initialSlots} />
      </div>
      */}
    </>
  );
}
