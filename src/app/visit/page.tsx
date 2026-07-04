import type { Metadata } from "next";
import { Shirt, Camera, Volume2, Footprints, Sun, HeartHandshake } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import PrayerTimesTable from "@/components/PrayerTimesTable";
import FeatureGrid from "@/components/FeatureGrid";

export const metadata: Metadata = {
  title: "Visitor Info",
  description:
    "Dress code, etiquette, and prayer-time guidance for visiting Zanzibar's historic mosques respectfully.",
};

const etiquette = [
  {
    icon: Shirt,
    title: "Dress modestly",
    description:
      "Shoulders, chest, and knees covered for everyone. A headscarf for women is appreciated near prayer halls; guides carry spare wraps.",
  },
  {
    icon: Footprints,
    title: "Remove your shoes",
    description:
      "Shoes come off before entering any covered prayer area — look for shoes already lined up at the entrance as your cue.",
  },
  {
    icon: Volume2,
    title: "Keep your voice low",
    description:
      "These are working mosques in residential neighbourhoods. Quiet conversation and calm movement are always appropriate.",
  },
  {
    icon: Camera,
    title: "Ask before photographing",
    description:
      "Exteriors and courtyards are usually fine to photograph freely; always ask before photographing worshippers or prayer halls in use.",
  },
  {
    icon: Sun,
    title: "Time your visit",
    description:
      "Mid-morning and mid-afternoon, outside of the five daily prayer windows, are the easiest times to visit without disrupting worship.",
  },
  {
    icon: HeartHandshake,
    title: "Follow your guide's lead",
    description:
      "If a caretaker or guide asks you to wait, stand aside, or skip a certain area, it's almost always about respecting worship in progress.",
  },
];

export default function VisitPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        eyebrow="Visitor information"
        title="Everything to know before you go"
        subtitle="A short briefing on dress, etiquette, and timing so your visit is comfortable for you and respectful of the communities who worship at these sites."
      />

      <div className="mt-14">
        <FeatureGrid features={etiquette} />
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        <PrayerTimesTable />
        <div className="rounded-2xl border border-ink-900/10 bg-white p-6">
          <h3 className="font-serif text-lg font-semibold text-ink-900">
            What to pack
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-700">
            <li>&bull; A light long-sleeve layer or shawl, even in Zanzibar&apos;s heat</li>
            <li>&bull; Slip-on shoes or sandals, easy to remove and carry</li>
            <li>&bull; A small bag for shoes if you&apos;re visiting several mosques in one day</li>
            <li>&bull; Sun protection — most courtyards are open-air</li>
            <li>&bull; A reusable water bottle for longer south-coast day trips</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
