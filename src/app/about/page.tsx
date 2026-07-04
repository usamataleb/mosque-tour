import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import PatternDivider from "@/components/PatternDivider";
import PatternOverlay from "@/components/PatternOverlay";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why Zanzibar Mosque Tour exists, and a short history of Islam's long presence on the Swahili coast.",
};

const timeline = [
  {
    period: "12th century",
    text: "The inscribed mihrab at Kizimkazi points to an established Muslim community on Zanzibar's southern coast, part of the wider network of Islamic trading settlements along the Swahili coast and western Indian Ocean.",
  },
  {
    period: "1698 – early 1800s",
    text: "Omani rule brings closer ties between Zanzibar and the Arabian Gulf, and Stone Town grows into a major dhow port, with mosques rising alongside the merchant houses of the old town.",
  },
  {
    period: "1830s – 1840s",
    text: "Sultan Seyyid Said moves his capital to Zanzibar. Stone Town's harbour quarters, including Malindi and Mnara, flourish, and their coral-stone mosques date from this era of rapid growth.",
  },
  {
    period: "Today",
    text: "Zanzibar's mosques remain active places of daily and Friday prayer for a population that is overwhelmingly Muslim, while also standing as some of East Africa's most significant Islamic architectural heritage.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-lagoon-950 py-20">
        <PatternOverlay />
        <div className="relative z-10 mx-auto max-w-3xl px-5">
          <SectionHeading
            eyebrow="Our story"
            title="A guide made with the communities it visits in mind"
            subtitle="Zanzibar Mosque Tour was created to help travellers understand the island's Islamic heritage properly — its history, its architecture, and the living communities who still gather at these sites to pray."
            light
          />
        </div>
      </section>
      <PatternDivider />

      <section className="mx-auto max-w-3xl px-5 py-20">
        <h2 className="font-serif text-2xl font-semibold text-ink-900">
          Our approach
        </h2>
        <div className="mt-4 space-y-4 text-base leading-relaxed text-ink-700">
          <p>
            Almost every mosque on this guide is still an active place of
            worship. That shapes how we run every visit: itineraries are
            timed around prayer, guides brief every visitor on modest dress
            and etiquette beforehand, and we prioritise sites and stories
            that are well documented over speculation.
          </p>
          <p>
            We built this as a focused guide rather than an exhaustive
            listing — five mosques across Stone Town, the south coast, and
            the north of the island, chosen because each tells a different
            part of Zanzibar&rsquo;s Islamic history, from a 12th-century
            inscription to a 19th-century royal palace mosque now in ruins.
          </p>
        </div>

        <h2 className="mt-14 font-serif text-2xl font-semibold text-ink-900">
          A short timeline
        </h2>
        <div className="mt-6 space-y-6 border-l-2 border-gold-400/40 pl-6">
          {timeline.map((item) => (
            <div key={item.period}>
              <p className="font-serif text-lg font-semibold text-clove-600">
                {item.period}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink-700">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
