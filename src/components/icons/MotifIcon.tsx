type Motif = "star" | "diamond" | "arch";

export default function MotifIcon({
  motif,
  className = "",
}: {
  motif: Motif;
  className?: string;
}) {
  if (motif === "star") {
    return (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path
          d="M16 2 L20 12 L30 16 L20 20 L16 30 L12 20 L2 16 L12 12 Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  if (motif === "diamond") {
    return (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <rect
          x="8"
          y="8"
          width="16"
          height="16"
          transform="rotate(45 16 16)"
          fill="currentColor"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M6 30 V16 A10 10 0 0 1 26 16 V30"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      />
    </svg>
  );
}
