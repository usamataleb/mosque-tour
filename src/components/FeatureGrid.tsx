import type { LucideIcon } from "lucide-react";

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function FeatureGrid({ features }: { features: Feature[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {features.map((feature) => (
        <div
          key={feature.title}
          className="rounded-2xl border border-ink-900/10 bg-white p-6 transition-shadow duration-300 hover:shadow-soft"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lagoon-900/10 text-lagoon-700">
            <feature.icon className="h-5 w-5" />
          </div>
          <h3 className="mt-4 font-serif text-lg font-semibold text-ink-900">
            {feature.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-500">
            {feature.description}
          </p>
        </div>
      ))}
    </div>
  );
}
