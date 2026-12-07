import { notFound } from "next/navigation";
// import type { Metadata } from "next";
// import VolunteerClient from "@/components/volunteer/VolunteerClient";

export default function VolunteerPage() {
  notFound();
}

/* Previous summit page (Odyssey 2026)
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Volunteer Attendance Portal | Odyssey 2026",
  description: "Live session attendance check-in and roster management for summit theatre volunteers.",
};

export default function VolunteerPage() {
  return <VolunteerClient />;
}
*/
