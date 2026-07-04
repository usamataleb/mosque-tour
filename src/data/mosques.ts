export type Region = "Stone Town" | "South Coast" | "North Zanzibar";

export interface Mosque {
  slug: string;
  name: string;
  localName?: string;
  region: Region;
  era: string;
  style: string;
  teaser: string;
  history: string[];
  significance: string;
  highlights: string[];
  visitingNotes: string[];
  address: string;
  mapQuery: string;
  accentPattern: "star" | "diamond" | "arch";
}

export const mosques: Mosque[] = [
  {
    slug: "kizimkazi-mosque",
    name: "Kizimkazi Mosque",
    localName: "Msikiti wa Kizimkazi",
    region: "South Coast",
    era: "Founded c. 12th century, rebuilt over time",
    style: "Coral-stone Kufic mihrab",
    teaser:
      "Home to one of the oldest surviving Islamic inscriptions on the East African coast, carved into a coral-stone mihrab in the fishing village of Kizimkazi Dimbani.",
    history: [
      "Kizimkazi is widely regarded as one of the earliest sites of Islamic worship on the Swahili coast. Its fame rests on a finely carved mihrab niche bearing a Kufic inscription that local tradition and early epigraphic surveys date to the 12th century, making it one of the oldest physical traces of Islam in East Africa.",
      "The surrounding structure has been rebuilt and extended many times over the centuries as the fishing community it serves has grown, but the original inscribed stonework was preserved and remains the centrepiece of the mosque today.",
      "Kizimkazi village itself has long been a meeting point of Swahili, Arab, and Persian trading influences, and the mosque is often cited by historians as evidence of just how early those maritime connections reached Zanzibar's southern shores.",
    ],
    significance:
      "A benchmark site for understanding the early spread of Islam along the Swahili coast, and a working mosque that still serves the local fishing community today.",
    highlights: [
      "Carved coral-stone mihrab with an early Kufic inscription",
      "Still an active neighbourhood mosque, not a museum",
      "Close to Kizimkazi's dolphin-watching bay for a combined half-day itinerary",
    ],
    visitingNotes: [
      "Visits are usually arranged with a local guide or caretaker who can unlock the inner chamber and explain the inscription.",
      "Modest dress is expected of all visitors; women should bring a headscarf.",
      "Photography of the mihrab is generally welcomed if you ask first — this is a place of daily worship, not a tourist attraction.",
    ],
    address: "Kizimkazi Dimbani, Unguja South Region, Zanzibar",
    mapQuery: "Kizimkazi Mosque, Zanzibar",
    accentPattern: "star",
  },
  {
    slug: "malindi-mosque",
    name: "Malindi Mosque",
    localName: "Msikiti wa Malindi",
    region: "Stone Town",
    era: "Minaret dated 1831",
    style: "Coral-rag construction with a distinctive stepped minaret",
    teaser:
      "One of Stone Town's oldest surviving mosques, tucked into the narrow lanes near the old dhow harbour, best known for its slender stepped minaret.",
    history: [
      "The Malindi quarter was, for centuries, the commercial and maritime heart of Stone Town — the district where dhows from the Arabian Gulf, Persia, and India unloaded their cargo. The mosque grew up alongside this trade, serving sailors, merchants, and the families who settled around the harbour.",
      "Its minaret carries a date of 1831, making it one of the earliest datable Islamic monuments still standing in the old town, though the congregation and building around it are considerably older in spirit if not in stone.",
      "Built from coral rag — the porous reef limestone quarried locally and used throughout historic Stone Town — the mosque exemplifies the vernacular building tradition that gives the old town its distinctive texture and colour.",
    ],
    significance:
      "A living link to Stone Town's identity as a maritime trading crossroads, and one of the best-preserved examples of coral-stone mosque architecture in the old town.",
    highlights: [
      "Distinctive tiered, stepped minaret visible above the rooftops of Malindi",
      "Coral-rag walls typical of 19th-century Stone Town construction",
      "A short walk from the old dhow harbour and fish market",
    ],
    visitingNotes: [
      "The mosque sits within a residential quarter — please keep voices low and follow your guide's lead on where visitors may stand.",
      "Non-Muslim visitors are usually welcome in the courtyard; entry to the prayer hall itself is best requested in advance.",
      "Combine with a walk through the Malindi and Baghani lanes to see other coral-stone buildings from the same era.",
    ],
    address: "Malindi Quarter, Stone Town, Zanzibar",
    mapQuery: "Malindi Mosque, Stone Town, Zanzibar",
    accentPattern: "arch",
  },
  {
    slug: "ijumaa-mosque",
    name: "Ijumaa (Friday) Mosque",
    localName: "Msikiti wa Ijumaa",
    region: "Stone Town",
    era: "19th century, restored in later decades",
    style: "Swahili congregational mosque",
    teaser:
      "Stone Town's principal Friday congregational mosque, where the old town's largest weekly gathering for communal prayer still takes place.",
    history: [
      "Ijumaa means \"Friday\" in Swahili, and the mosque takes its name from its role as the old town's central venue for jumu'ah, the obligatory Friday congregational prayer that draws the week's largest gathering of worshippers.",
      "Like much of Stone Town, the building has been repaired and expanded over generations, reflecting the growth of the community it serves rather than a single moment of construction.",
      "Its central location places it at the crossroads of several of Stone Town's oldest residential quarters, and it remains one of the most active mosques in the old town today.",
    ],
    significance:
      "The social and spiritual anchor of Friday prayer in Stone Town, illustrating how the old town's mosques continue to structure daily and weekly life for residents.",
    highlights: [
      "The old town's principal site for Friday communal prayer",
      "Set within a dense, atmospheric tangle of Stone Town lanes",
      "A good stop for understanding the rhythm of daily life around prayer times",
    ],
    visitingNotes: [
      "Avoid visiting immediately before or during Friday midday prayer, when the mosque is at its busiest with worshippers.",
      "As with all working mosques on this tour, dress modestly and ask before stepping past the courtyard.",
      "Guides can help time a visit for a quieter moment outside of prayer hours.",
    ],
    address: "Central Stone Town, Zanzibar",
    mapQuery: "Ijumaa Mosque, Stone Town, Zanzibar",
    accentPattern: "diamond",
  },
  {
    slug: "mtoni-mosque-ruins",
    name: "Mtoni Mosque Ruins",
    localName: "Magofu ya Mtoni",
    region: "North Zanzibar",
    era: "Early 19th century (Sultan Seyyid Said era)",
    style: "Royal palace mosque, now in ruins",
    teaser:
      "The roofless prayer hall of Mtoni Palace, built for Sultan Seyyid Said's household just north of Stone Town, standing quietly among baobab trees by the shore.",
    history: [
      "Mtoni Palace was built in the early 19th century as the residence of Sultan Seyyid Said, who moved the seat of the Omani Sultanate to Zanzibar and made the island the centre of a trading empire stretching across the western Indian Ocean.",
      "The palace mosque served the royal household and its retinue. After the palace fell into disrepair over the following century, its walls and the mosque's arched openings remained standing as one of the most atmospheric ruin sites near Stone Town.",
      "Today the roofless mosque, framed by its surviving mihrab wall and arcades, is a quiet counterpoint to the still-active mosques elsewhere on this tour — a reminder of how the island's Islamic architectural heritage spans both living worship and preserved history.",
    ],
    significance:
      "A rare surviving fragment of Zanzibar's 19th-century royal court, and a chance to see mosque architecture as an archaeological site rather than a place of active worship.",
    highlights: [
      "Roofless mihrab wall and arcades open to the sky",
      "Set within the wider Mtoni Palace ruins on the shoreline north of Stone Town",
      "Quiet, uncrowded site — best visited in the soft light of late afternoon",
    ],
    visitingNotes: [
      "As a ruin rather than an active mosque, there is no prayer-hall etiquette to observe, but modest dress is still appreciated out of respect for the site.",
      "Uneven ground and low walls — sturdy shoes are recommended.",
      "Best paired with a short coastal walk, as the site sits directly on the water.",
    ],
    address: "Mtoni, north of Stone Town, Zanzibar",
    mapQuery: "Mtoni Palace Ruins, Zanzibar",
    accentPattern: "arch",
  },
  {
    slug: "mnara-mosque",
    name: "Mnara Mosque",
    localName: "Msikiti wa Mnara",
    region: "Stone Town",
    era: "19th century",
    style: "Stepped-tower minaret",
    teaser:
      "Named for its tower — \"mnara\" means minaret or lighthouse in Swahili — this Stone Town mosque is known for its striking stepped-tower silhouette above the old town rooftops.",
    history: [
      "Mnara takes its name directly from the Swahili word for tower, a nod to the mosque's most recognisable feature: a tall, stepped minaret that rises above the surrounding coral-stone houses of Stone Town.",
      "Like its neighbour Malindi Mosque, Mnara grew up serving the merchant and seafaring families of the old harbour district, and its architecture reflects the same coral-rag building tradition found throughout the historic quarter.",
      "The mosque remains an active neighbourhood place of worship and a familiar landmark for residents navigating Stone Town's maze of lanes.",
    ],
    significance:
      "A landmark example of the stepped-minaret style found across Stone Town's historic mosques, and an easy orientation point when exploring the old town on foot.",
    highlights: [
      "One of the tallest and most photogenic minarets in the old town",
      "A short stroll from Malindi Mosque, making the two easy to combine",
      "A good vantage point for understanding Stone Town's rooftop skyline",
    ],
    visitingNotes: [
      "The mosque is best appreciated from the street and courtyard; ask locally before entering the prayer hall.",
      "Early morning light makes for the best photographs of the minaret against the sky.",
      "Modest dress applies here as at every site on this tour.",
    ],
    address: "Near Malindi, Stone Town, Zanzibar",
    mapQuery: "Mnara Mosque, Stone Town, Zanzibar",
    accentPattern: "star",
  },
];

export function getMosqueBySlug(slug: string): Mosque | undefined {
  return mosques.find((m) => m.slug === slug);
}

export const regions: Region[] = ["Stone Town", "South Coast", "North Zanzibar"];
