import { cn } from "@/lib/utils";

const STYLES = {
  Services: "bg-sky-50 text-sky-700 ring-sky-200",
  Area: "bg-teal-50 text-teal-700 ring-teal-200",
  Booking: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  Offers: "bg-amber-50 text-amber-700 ring-amber-200",
  Team: "bg-violet-50 text-violet-700 ring-violet-200",
};

export default function CategoryBadge({ category, className }) {
  if (!category) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] ring-1 ring-inset",
        STYLES[category] ?? "bg-slate-50 text-slate-600 ring-slate-200",
        className,
      )}
    >
      {category}
    </span>
  );
}