export default function PatternDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pattern-divider h-3 w-full ${className}`}
    />
  );
}
