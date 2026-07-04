import type { Metadata } from "next";
import { Clock, Users, Check } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import { tours } from "@/data/tours";

export const metadata: Metadata = {
  title: "Guided Tours",
  description:
    "Guided heritage tours of Zanzibar's historic mosques, from a half-day Stone Town walk to a full-day trip to Kizimkazi.",
};

export default function ToursPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        eyebrow="Guided tours"
        title="Three ways to explore Zanzibar's mosques"
        subtitle="Every itinerary is paced around prayer times and led by a local guide who can speak to both history and etiquette."
      />

      <div className="mt-14 space-y-8">
        {tours.map((tour) => (
          <div
            key={tour.slug}
            className="grid gap-8 rounded-2xl border border-ink-900/10 bg-white p-8 lg:grid-cols-3"
          >
            <div className="lg:col-span-2">
              <h2 className="font-serif text-2xl font-semibold text-ink-900">
                {tour.name}
              </h2>
              <div className="mt-3 flex flex-wrap gap-4 text-sm text-ink-500">
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-clove-600" />
                  {tour.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-clove-600" />
                  {tour.group}
                </span>
              </div>
              <p className="mt-4 text-base leading-relaxed text-ink-700">
                {tour.summary}
              </p>
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">
                  Stops
                </p>
                <p className="mt-1.5 text-sm text-ink-700">
                  {tour.stops.join(" · ")}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-sand-100/70 p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">
                Included
              </p>
              <ul className="mt-3 space-y-2.5">
                {tour.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-lagoon-700" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button href="/contact" variant="primary" className="mt-6 w-full">
                Enquire about this tour
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
