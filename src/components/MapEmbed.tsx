export default function MapEmbed({
  query,
  address,
}: {
  query: string;
  address: string;
}) {
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;

  return (
    <div className="overflow-hidden rounded-2xl border border-ink-900/10">
      <iframe
        title={`Map showing ${address}`}
        src={src}
        loading="lazy"
        className="h-72 w-full"
        style={{ border: 0 }}
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
