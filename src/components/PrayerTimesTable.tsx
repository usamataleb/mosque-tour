import { Clock } from "lucide-react";

const times = [
  { name: "Fajr", window: "5:00 – 5:30 AM" },
  { name: "Dhuhr", window: "12:15 – 12:45 PM" },
  { name: "Asr", window: "3:45 – 4:15 PM" },
  { name: "Maghrib", window: "Just after sunset" },
  { name: "Isha", window: "7:00 – 7:30 PM" },
];

export default function PrayerTimesTable() {
  return (
    <div className="rounded-2xl border border-ink-900/10 bg-white p-6">
      <div className="flex items-center gap-2.5 text-lagoon-800">
        <Clock className="h-5 w-5" />
        <h3 className="font-serif text-lg font-semibold text-ink-900">
          Typical daily prayer windows
        </h3>
      </div>
      <p className="mt-2 text-sm text-ink-500">
        Zanzibar sits close to the equator, so prayer times shift only
        slightly across the year. These are representative windows —
        always confirm the exact time locally, as it changes daily by a
        few minutes.
      </p>
      <dl className="mt-5 divide-y divide-ink-900/10">
        {times.map((t) => (
          <div key={t.name} className="flex items-center justify-between py-2.5 text-sm">
            <dt className="font-medium text-ink-900">{t.name}</dt>
            <dd className="text-ink-500">{t.window}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
