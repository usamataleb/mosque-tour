import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Info } from "lucide-react";
import { mosques, getMosqueBySlug } from "@/data/mosques";
import QuickFacts from "@/components/QuickFacts";
import MapEmbed from "@/components/MapEmbed";
import Button from "@/components/Button";
import MotifIcon from "@/components/icons/MotifIcon";
import PatternDivider from "@/components/PatternDivider";
import PatternOverlay from "@/components/PatternOverlay";

export function generateStaticParams() {
  return mosques.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const mosque = getMosqueBySlug(slug);
  if (!mosque) return {};
  return {
    title: mosque.name,
    description: mosque.teaser,
  };
}

export default async function MosquePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mosque = getMosqueBySlug(slug);
  if (!mosque) notFound();

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-lagoon-900 via-lagoon-950 to-lagoon-950">
        <PatternOverlay />
        <div className="relative z-10 mx-auto max-w-6xl px-5 py-16">
          <Link
            href="/mosques"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sand-100/70 transition-colors hover:text-gold-400"
          >
            <ArrowLeft className="h-4 w-4" /> Back to all mosques
          </Link>
          <div className="mt-6 flex items-start gap-5">
            <MotifIcon
              motif={mosque.accentPattern}
              className="mt-1 h-10 w-10 shrink-0 text-gold-400"
            />
            <div>
              <span className="rounded-full bg-lagoon-950/60 px-3 py-1 text-xs font-medium text-gold-300">
                {mosque.region}
              </span>
              <h1 className="mt-4 text-balance font-serif text-4xl font-semibold text-sand-50 sm:text-5xl">
                {mosque.name}
              </h1>
              {mosque.localName && (
                <p className="mt-2 text-lg text-sand-100/70">{mosque.localName}</p>
              )}
              <p className="mt-5 max-w-2xl text-balance text-base leading-relaxed text-sand-100/85">
                {mosque.teaser}
              </p>
            </div>
          </div>
        </div>
      </section>
      <PatternDivider />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-ink-900">
                History
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-ink-700">
                {mosque.history.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-ink-900">
                Highlights
              </h2>
              <ul className="mt-4 space-y-3">
                {mosque.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink-700">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-lagoon-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-clove-500/25 bg-clove-500/5 p-6">
              <div className="flex items-center gap-2.5 text-clove-700">
                <Info className="h-5 w-5" />
                <h2 className="font-serif text-lg font-semibold">
                  Visiting notes
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5">
                {mosque.visitingNotes.map((note) => (
                  <li key={note} className="text-sm leading-relaxed text-ink-700">
                    &bull; {note}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-ink-900">
                Location
              </h2>
              <p className="mt-2 text-sm text-ink-500">{mosque.address}</p>
              <div className="mt-4">
                <MapEmbed query={mosque.mapQuery} address={mosque.address} />
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <QuickFacts mosque={mosque} />
            <div className="rounded-2xl bg-lagoon-950 p-6 text-sand-50">
              <h3 className="font-serif text-lg font-semibold">
                Want to visit in person?
              </h3>
              <p className="mt-2 text-sm text-sand-100/80">
                See this mosque on a guided heritage tour, timed around
                prayer hours and paired with nearby sites.
              </p>
              <Button href="/tours" variant="primary" className="mt-4 w-full">
                View guided tours
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
