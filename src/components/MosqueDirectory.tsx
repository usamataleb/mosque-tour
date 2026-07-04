"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { mosques, regions, type Region } from "@/data/mosques";
import MosqueCard from "@/components/MosqueCard";

export default function MosqueDirectory() {
  const searchParams = useSearchParams();
  const initialRegion = searchParams.get("region");
  const validInitial =
    initialRegion && (regions as string[]).includes(initialRegion)
      ? (initialRegion as Region)
      : "All";

  const [active, setActive] = useState<Region | "All">(validInitial);

  const filtered = useMemo(
    () => (active === "All" ? mosques : mosques.filter((m) => m.region === active)),
    [active],
  );

  const tabs: (Region | "All")[] = ["All", ...regions];

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActive(tab)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 ${
              active === tab
                ? "border-lagoon-800 bg-lagoon-900 text-sand-50"
                : "border-ink-900/15 text-ink-700 hover:border-lagoon-700 hover:text-lagoon-800"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((mosque) => (
          <MosqueCard key={mosque.slug} mosque={mosque} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-ink-500">
          No mosques found for this region yet.
        </p>
      )}
    </div>
  );
}
