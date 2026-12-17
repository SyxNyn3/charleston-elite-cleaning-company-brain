import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import GapCard from "@/components/gaps/GapCard";
import GapToEntryDialog from "@/components/gaps/GapToEntryDialog";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authed/gaps")({
  head: () => ({ meta: [{ title: "Gaps · Company Brain" }] }),
  component: GapsScreen,
});

const VIEWS = [
  { key: "open", label: "Open" },
  { key: "all", label: "All" },
];

function GapsScreen() {
  const [gaps, setGaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("open");
  const [selected, setSelected] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const load = async () => {
    const page = await base44.entities.Gap.list({ sort: "-created_date", limit: 200 });
    setGaps(page.items);
  };

  useEffect(() => {
    load()
      .catch(() => toast.error("Couldn't load the gaps."))
      .finally(() => setLoading(false));
  }, []);

  const openCount = useMemo(() => gaps.filter((gap) => gap.status === "open").length, [gaps]);
  const visible = useMemo(
    () => (view === "open" ? gaps.filter((gap) => gap.status === "open") : gaps),
    [gaps, view],
  );

  const dismiss = async (gap) => {
    try {
      await base44.entities.Gap.update(gap.id, { status: "dismissed" });
      await load();
      toast.success("Gap dismissed");
    } catch {
      toast.error("That didn't save. Try again.");
    }
  };

  const startConvert = (gap) => {
    setSelected(gap);
    setDialogOpen(true);
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 border-b border-slate-200/70 bg-white/50 px-4 pb-3 pt-5 backdrop-blur-xl md:px-10 md:pt-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-heading text-[22px] font-extrabold tracking-tight text-slate-900 md:text-[28px]">Gaps</h1>
          <p className="mt-1 text-[13px] leading-relaxed text-slate-500 md:text-sm">
            {loading
              ? "Checking what the brain couldn't answer…"
              : `${openCount} unanswered ${openCount === 1 ? "question" : "questions"} waiting on Neide.`}
          </p>

          <div className="mt-4 inline-flex rounded-xl bg-slate-100/80 p-1">
            {VIEWS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setView(item.key)}
                className={cn(
                  "rounded-lg px-3.5 py-1.5 text-[12.5px] font-bold transition-all",
                  view === item.key
                    ? "bg-white text-sky-700 shadow-sm"
                    : "text-slate-500 hover:text-slate-700",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 md:px-10">
        <div className="mx-auto max-w-3xl space-y-2.5 pb-6">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-16 text-slate-400">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="text-[13px] font-medium">Loading gaps…</span>
            </div>
          ) : visible.length ? (
            visible.map((gap) => (
              <GapCard key={gap.id} gap={gap} onConvert={startConvert} onDismiss={dismiss} />
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-14 text-center">
              <CheckCircle2 className="mx-auto h-6 w-6 text-emerald-400" />
              <p className="mt-3 font-heading text-[15px] font-bold text-slate-700">
                {view === "open" ? "No open gaps" : "Nothing logged yet"}
              </p>
              <p className="mx-auto mt-1 max-w-xs text-[13px] text-slate-500">
                {view === "open"
                  ? "Every question so far was answered from the knowledge base."
                  : "When the brain can't answer, the question lands here automatically."}
              </p>
            </div>
          )}
        </div>
      </div>

      <GapToEntryDialog
        gap={selected}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onConverted={load}
      />
    </div>
  );
}