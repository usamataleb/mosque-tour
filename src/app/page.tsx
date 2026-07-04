import { Compass, Clock, Shirt, BookOpenText, ArrowRight } from "lucide-react";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import MosqueCard from "@/components/MosqueCard";
import FeatureGrid from "@/components/FeatureGrid";
import PatternDivider from "@/components/PatternDivider";
import PatternOverlay from "@/components/PatternOverlay";
import MotifIcon from "@/components/icons/MotifIcon";
import { mosques } from "@/data/mosques";

const features = [
  {
    icon: Compass,
    title: "Guided by locals",
    description:
      "Every tour is led by a Zanzibari guide who can navigate both the history and the etiquette of each site.",
  },
  {
    icon: Clock,
    title: "Timed with respect",
    description:
      "Itineraries are planned around prayer times, so your visit never interrupts worship.",
  },
  {
    icon: Shirt,
    title: "Dress code, sorted",
    description:
      "Modest-dress wraps and guidance are provided so you can enter each site with confidence.",
  },
  {
    icon: BookOpenText,
    title: "Real history, not myth",
    description:
      "From 12th-century inscriptions to 19th-century minarets, we tell each mosque's documented story.",
  },
];

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-lagoon-950 via-lagoon-900 to-lagoon-800">
        <PatternOverlay />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-5 py-24 text-center sm:py-32">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-lagoon-950/40 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold-300">
            <MotifIcon motif="star" className="h-3.5 w-3.5" />
            Zanzibar, Tanzania
          </span>
          <h1 className="mt-6 max-w-3xl text-balance font-serif text-4xl font-semibold text-sand-50 sm:text-6xl">
            Walk the mosques that shaped the Swahili coast
          </h1>
          <p className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-sand-100/80">
            From a 12th-century inscription at Kizimkazi to Stone Town&apos;s
            coral-stone minarets, discover Zanzibar&apos;s Islamic heritage on a
            guided tour built around history, hospitality, and respect for
            active places of worship.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href="/tours" variant="primary">
              Browse guided tours <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/mosques" variant="secondary">
              Explore the mosques
            </Button>
          </div>
        </div>
      </section>
      <PatternDivider />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeading
          eyebrow="Why tour with us"
          title="A tour built around understanding, not just sightseeing"
          subtitle="These are living places of worship first, and heritage sites second. Our tours are designed so visitors experience both, respectfully."
        />
        <div className="mt-12">
          <FeatureGrid features={features} />
        </div>
      </section>

      <section className="bg-sand-100/60 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            eyebrow="Featured sites"
            title="Five mosques, centuries of history"
            subtitle="A cross-section of Zanzibar's Islamic architecture — from a working coral-stone mosque in Stone Town to a roofless royal ruin on the northern shore."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mosques.map((mosque) => (
              <MosqueCard key={mosque.slug} mosque={mosque} />
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Button href="/mosques" variant="ghost">
              View all mosques <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="relative grid gap-10 overflow-hidden rounded-3xl bg-lagoon-950 p-10 sm:p-14 lg:grid-cols-2 lg:items-center">
          <PatternOverlay />
          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Plan your visit
            </p>
            <h2 className="mt-3 text-balance font-serif text-3xl font-semibold text-sand-50 sm:text-4xl">
              Ready before you arrive: dress code, timing, and etiquette
            </h2>
            <p className="mt-4 text-balance leading-relaxed text-sand-100/80">
              Every mosque on this guide is an active place of worship. Our
              visitor info page covers modest dress, prayer-time windows, and
              simple etiquette so you can visit with confidence and care.
            </p>
          </div>
          <div className="relative z-10 flex flex-col gap-4 sm:flex-row lg:justify-end">
            <Button href="/visit" variant="primary">
              Visitor information
            </Button>
            <Button href="/contact" variant="secondary">
              Ask a question
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
