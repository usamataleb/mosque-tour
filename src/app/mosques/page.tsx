import { Suspense } from "react";
import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import MosqueDirectory from "@/components/MosqueDirectory";

export const metadata: Metadata = {
  title: "All Mosques",
  description:
    "Browse the historic mosques of Zanzibar, from Stone Town's coral-stone minarets to the ancient Kufic inscription at Kizimkazi.",
};

export default function MosquesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        eyebrow="The directory"
        title="Every mosque on this guide"
        subtitle="Filter by region to plan a route, or open any mosque for its full history, quick facts, and visiting notes."
      />
      <div className="mt-12">
        <Suspense fallback={null}>
          <MosqueDirectory />
        </Suspense>
      </div>
    </div>
  );
}
