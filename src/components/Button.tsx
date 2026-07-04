import Link from "next/link";
import type { ReactNode } from "react";

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500";

  const variants: Record<string, string> = {
    primary: "bg-gold-500 text-lagoon-950 hover:bg-gold-400",
    secondary:
      "bg-lagoon-900 text-sand-50 hover:bg-lagoon-800 border border-lagoon-700",
    ghost:
      "border border-ink-900/15 text-ink-900 hover:border-gold-500 hover:text-clove-600",
  };

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
