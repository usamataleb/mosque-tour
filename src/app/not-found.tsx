import Button from "@/components/Button";
import MotifIcon from "@/components/icons/MotifIcon";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-32 text-center">
      <MotifIcon motif="star" className="h-10 w-10 text-gold-500" />
      <h1 className="mt-6 font-serif text-3xl font-semibold text-ink-900">
        This page has wandered off the map
      </h1>
      <p className="mt-3 text-ink-500">
        We couldn&apos;t find what you were looking for. Try the mosque
        directory, or head back home.
      </p>
      <div className="mt-8 flex gap-4">
        <Button href="/" variant="primary">Home</Button>
        <Button href="/mosques" variant="ghost">All mosques</Button>
      </div>
    </div>
  );
}
