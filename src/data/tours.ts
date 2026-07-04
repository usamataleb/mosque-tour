export interface Tour {
  slug: string;
  name: string;
  duration: string;
  group: string;
  summary: string;
  stops: string[];
  includes: string[];
};

export const tours: Tour[] = [
  {
    slug: "stone-town-heritage-walk",
    name: "Stone Town Mosque Heritage Walk",
    duration: "Half day, approx. 3 hours",
    group: "Small groups of up to 8",
    summary:
      "An unhurried walk through Stone Town's old harbour quarter, tracing coral-stone architecture from Malindi to Mnara and the Ijumaa congregational mosque.",
    stops: ["Malindi Mosque", "Mnara Mosque", "Ijumaa (Friday) Mosque"],
    includes: [
      "Local guide with knowledge of Swahili coast Islamic history",
      "Modest-dress wraps provided for visitors who need them",
      "Stops at nearby coral-stone landmarks along the way",
    ],
  },
  {
    slug: "south-coast-heritage-day",
    name: "South Coast Heritage & Kizimkazi Day Trip",
    duration: "Full day, approx. 7 hours",
    group: "Small groups of up to 6",
    summary:
      "A full day south to Kizimkazi, home to one of East Africa's oldest Islamic inscriptions, with time built in for the bay's dolphin pods and a relaxed coastal lunch.",
    stops: ["Kizimkazi Mosque", "Kizimkazi Dimbani village and bay"],
    includes: [
      "Return transport from Stone Town",
      "Guided visit to the mihrab chamber",
      "Lunch at a local seafront restaurant",
    ],
  },
  {
    slug: "private-custom-tour",
    name: "Private Custom Heritage Tour",
    duration: "Flexible, half or full day",
    group: "Private, any group size",
    summary:
      "Build your own route across any of the mosques on this guide, paced to your interests — whether that's architecture, history, photography, or quiet reflection.",
    stops: ["Any combination of mosques on this guide"],
    includes: [
      "Dedicated guide and vehicle",
      "Itinerary planned around prayer times and opening hours",
      "Flexible pacing for photography or extended visits",
    ],
  },
];
