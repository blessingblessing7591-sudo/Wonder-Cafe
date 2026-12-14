import type { Diet } from "../types.ts";
import { dietLabel } from "../lib/format.ts";

export function DietBadge({ diet }: { diet: Diet }) {
  const vegetarian = diet === "vegetarian";
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] ${
        vegetarian
          ? "border-emerald-800/40 bg-emerald-50 text-emerald-900"
          : "border-burgundy/40 bg-[#f8ecec] text-burgundy"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${vegetarian ? "bg-emerald-700" : "bg-burgundy"}`}
        aria-hidden="true"
      />
      {dietLabel(diet)}
    </span>
  );
}
