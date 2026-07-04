import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch to plan a guided mosque tour of Zanzibar or ask a question about visiting.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        eyebrow="Get in touch"
        title="Let's plan your visit"
        subtitle="Whether you want a guided tour or just have a question about visiting respectfully, we're happy to help."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-3 rounded-2xl border border-ink-900/10 bg-white p-8">
          <EnquiryForm />
        </div>

        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-2xl bg-lagoon-950 p-8 text-sand-50">
            <h3 className="font-serif text-lg font-semibold">Direct contact</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                Stone Town, Zanzibar, Tanzania
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <a className="hover:text-gold-400" href="mailto:hello@zanzibarmosquetour.example">
                  hello@zanzibarmosquetour.example
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <a className="hover:text-gold-400" href="tel:+255000000000">
                  +255 000 000 000
                </a>
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-ink-900/10 bg-sand-100/70 p-8">
            <h3 className="font-serif text-lg font-semibold text-ink-900">
              Best times to reach us
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-700">
              We reply outside of prayer hours, typically within one business
              day. For same-day tour requests, a phone call is fastest.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
