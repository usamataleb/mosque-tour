import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Mosque } from "@/data/mosques";
import MotifIcon from "@/components/icons/MotifIcon";
import PatternOverlay from "@/components/PatternOverlay";

export default function MosqueCard({ mosque }: { mosque: Mosque }) {
  return (
    <Link
      href={`/mosques/${mosque.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-ink-900/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-lagoon-800 via-lagoon-900 to-lagoon-950">
        <PatternOverlay />
        <MotifIcon
          motif={mosque.accentPattern}
          className="relative z-10 h-14 w-14 text-gold-400/90 transition-transform duration-300 group-hover:scale-110"
        />
        <span className="absolute left-4 top-4 z-10 rounded-full bg-lagoon-950/70 px-3 py-1 text-xs font-medium text-sand-100 backdrop-blur">
          {mosque.region}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div>
          <h3 className="font-serif text-xl font-semibold text-ink-900">
            {mosque.name}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-500">
            <MapPin className="h-3.5 w-3.5 text-clove-600" />
            {mosque.era}
          </p>
        </div>
        <p className="flex-1 text-sm leading-relaxed text-ink-700">
          {mosque.teaser}
        </p>
        <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-clove-600 transition-colors group-hover:text-clove-700">
          Explore this mosque
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
