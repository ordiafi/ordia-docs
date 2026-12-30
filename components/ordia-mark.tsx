import { cn } from "@/lib/utils";

/**
 * Ordia's mark: an "O" split into two offset halves, the two sides of a
 * double-entry ledger. Drawn in currentColor, so it follows the theme.
 * Interim mark: replace these paths when the final logo is ready, and the
 * header, sidebar, 404 page and social images all follow.
 */
export const ORDIA_MARK_PATHS = [
  { d: "M14.75 4.09A12 12 0 0 0 14.75 27.91V23.39A7.5 7.5 0 0 1 14.75 8.61Z", dy: -1.25 },
  { d: "M17.25 4.09A12 12 0 0 1 17.25 27.91V23.39A7.5 7.5 0 0 0 17.25 8.61Z", dy: 1.25 },
] as const;

export function OrdiaMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={cn("size-6 shrink-0", className)}
    >
      {ORDIA_MARK_PATHS.map((p) => (
        <path key={p.d} d={p.d} transform={`translate(0 ${p.dy})`} />
      ))}
    </svg>
  );
}
