import { ArrowRight, Check, X } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const STATUS = {
  open: { label: "Open", className: "bg-amber-50 text-amber-700 ring-amber-200" },
  converted: { label: "Added", className: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
  dismissed: { label: "Dismissed", className: "bg-slate-100 text-slate-500 ring-slate-200" },
};

export default function GapCard({ gap, onConvert, onDismiss }) {
  const status = STATUS[gap.status] ?? STATUS.open;
  const asked = gap.times_asked ?? 1;

  return (
    <article className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm shadow-slate-900/[0.03] transition-all hover:border-sky-200 hover:shadow-md hover:shadow-sky-500/[0.07]">
      <div className="flex items-start justify-between gap-3">
        <p className="font-heading text-[15px] font-bold leading-snug text-slate-900">“{gap.question}”</p>
        <span
          className={cn(
            "shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] ring-1 ring-inset",
            status.className,
          )}
        >
          {status.label}
        </span>
      </div>

      <p className="mt-1.5 text-[12px] font-medium text-slate-400">
        Asked {asked === 1 ? "once" : `${asked}×`}
        {gap.created_date ? ` · first on ${format(new Date(gap.created_date), "MMM d")}` : ""}
      </p>

      {gap.status === "open" ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onConvert(gap)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3 py-2 text-[12.5px] font-bold text-white shadow-sm shadow-sky-600/25 transition-all hover:bg-sky-700 active:scale-[0.98]"
          >
            Turn into entry
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.6} />
          </button>
          <button
            type="button"
            onClick={() => onDismiss(gap)}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-[12.5px] font-semibold text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-3.5 w-3.5" strokeWidth={2.6} />
            Dismiss
          </button>
        </div>
      ) : gap.status === "converted" ? (
        <p className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-emerald-700">
          <Check className="h-3.5 w-3.5" strokeWidth={2.8} />
          Now an entry in the brain
        </p>
      ) : null}
    </article>
  );
}