import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import MotifIcon from "@/components/icons/MotifIcon";
import PatternDivider from "@/components/PatternDivider";

export default function Footer() {
  return (
    <footer className="mt-24 bg-lagoon-950 text-sand-100/80">
      <PatternDivider />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5 text-sand-50">
            <MotifIcon motif="star" className="h-5 w-5 text-gold-400" />
            <span className="font-serif text-base font-semibold">
              Zanzibar Mosque Tour
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-sand-100/70">
            A respectful guide to the historic mosques of Zanzibar, for
            travellers who want to understand the island&apos;s Islamic heritage,
            not just photograph it.
          </p>
        </div>

        <div>
          <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-gold-400">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link className="hover:text-gold-400" href="/mosques">All mosques</Link></li>
            <li><Link className="hover:text-gold-400" href="/tours">Guided tours</Link></li>
            <li><Link className="hover:text-gold-400" href="/visit">Visitor info</Link></li>
            <li><Link className="hover:text-gold-400" href="/about">Our story</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-gold-400">
            Regions
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link className="hover:text-gold-400" href="/mosques?region=Stone+Town">Stone Town</Link></li>
            <li><Link className="hover:text-gold-400" href="/mosques?region=South+Coast">South Coast</Link></li>
            <li><Link className="hover:text-gold-400" href="/mosques?region=North+Zanzibar">North Zanzibar</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-gold-400">
            Get in touch
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              Stone Town, Zanzibar, Tanzania
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              <a className="hover:text-gold-400" href="mailto:hello@zanzibarmosquetour.example">
                hello@zanzibarmosquetour.example
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              <a className="hover:text-gold-400" href="tel:+255000000000">
                +255 000 000 000
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-6 text-center text-xs text-sand-100/50">
        &copy; {new Date().getFullYear()} Zanzibar Mosque Tour. Built with respect for the communities who worship at these sites.
      </div>
    </footer>
  );
}
