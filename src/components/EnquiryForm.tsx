"use client";

import { useState } from "react";
import { Send } from "lucide-react";

const CONTACT_EMAIL = "hello@zanzibarmosquetour.example";

export default function EnquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Tour enquiry from ${name || "website visitor"}`);
    const body = encodeURIComponent(
      `${message}\n\n— ${name}${email ? ` (${email})` : ""}`,
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="text-sm font-medium text-ink-900">
          Name
        </label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-ink-900/15 px-3.5 py-2.5 text-sm text-ink-900 outline-none transition-colors focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/20"
        />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium text-ink-900">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-ink-900/15 px-3.5 py-2.5 text-sm text-ink-900 outline-none transition-colors focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/20"
        />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium text-ink-900">
          Message
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-ink-900/15 px-3.5 py-2.5 text-sm text-ink-900 outline-none transition-colors focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/20"
          placeholder="Tell us which mosques or tour you're interested in, your dates, and group size."
        />
      </div>
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-lagoon-950 transition-colors duration-200 hover:bg-gold-400"
      >
        Send enquiry <Send className="h-4 w-4" />
      </button>
      <p className="text-xs text-ink-500">
        This opens your email app with your message pre-filled to{" "}
        {CONTACT_EMAIL}.
      </p>
    </form>
  );
}
