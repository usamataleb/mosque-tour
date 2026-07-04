import { Landmark, MapPin, Layers } from "lucide-react";
import type { Mosque } from "@/data/mosques";

export default function QuickFacts({ mosque }: { mosque: Mosque }) {
  const facts = [
    { icon: Landmark, label: "Era", value: mosque.era },
    { icon: Layers, label: "Style", value: mosque.style },
    { icon: MapPin, label: "Region", value: mosque.region },
  ];

  return (
    <div className="rounded-2xl border border-ink-900/10 bg-white p-6">
      <h3 className="font-serif text-lg font-semibold text-ink-900">
        Quick facts
      </h3>
      <dl className="mt-4 space-y-4">
        {facts.map((fact) => (
          <div key={fact.label} className="flex gap-3">
            <fact.icon className="mt-0.5 h-4 w-4 shrink-0 text-clove-600" />
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-ink-500">
                {fact.label}
              </dt>
              <dd className="text-sm text-ink-900">{fact.value}</dd>
            </div>
          </div>
        ))}
      </dl>
      <div className="mt-5 border-t border-ink-900/10 pt-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">
          Significance
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
          {mosque.significance}
        </p>
      </div>
    </div>
  );
}
