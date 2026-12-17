import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Loader2, Plus, Search } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import EntryCard from "@/components/knowledge/EntryCard";
import EntryForm from "@/components/knowledge/EntryForm";
import { CATEGORIES, CATEGORY_BLURB } from "@/lib/knowledge";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authed/knowledge")({
  head: () => ({ meta: [{ title: "Knowledge · Company Brain" }] }),
  component: KnowledgeScreen,
});

function KnowledgeScreen() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    const page = await base44.entities.KnowledgeEntry.list({ sort: "-updated_date", limit: 200 });
    setEntries(page.items);
  };

  useEffect(() => {
    load()
      .catch(() => toast.error("Couldn't load the knowledge base."))
      .finally(() => setLoading(false));
  }, []);

  const counts = useMemo(() => {
    const map = { All: entries.length };
    entries.forEach((entry) => {
      map[entry.category] = (map[entry.category] ?? 0) + 1;
    });
    return map;
  }, [entries]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return entries
      .filter((entry) => (category === "All" ? true : entry.category === category))
      .filter((entry) =>
        needle
          ? [entry.title, entry.content, entry.keywords, entry.category]
              .filter(Boolean)
              .some((field) => field.toLowerCase().includes(needle))
          : true,
      );
  }, [entries, query, category]);

  const groups = useMemo(
    () =>
      CATEGORIES.map((name) => ({
        name,
        items: filtered
          .filter((entry) => entry.category === name)
          .sort((a, b) => (a.title ?? "").localeCompare(b.title ?? "")),
      })).filter((group) => group.items.length),
    [filtered],
  );

  const openNew = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (entry) => {
    setEditing(entry);
    setFormOpen(true);
  };

  const saveEntry = async (values) => {
    try {
      if (editing) {
        await base44.entities.KnowledgeEntry.update(editing.id, values);
        toast.success("Entry updated");
      } else {
        await base44.entities.KnowledgeEntry.create(values);
        toast.success("Added to the brain");
      }
      await load();
      return true;
    } catch {
      toast.error("That didn't save. Try again.");
      return false;
    }
  };

  const deleteEntry = async (entry) => {
    try {
      await base44.entities.KnowledgeEntry.delete(entry.id);
      await load();
      toast.success("Entry deleted");
    } catch {
      toast.error("That didn't delete. Try again.");
    }
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 border-b border-slate-200/70 bg-white/50 px-4 pb-3 pt-5 backdrop-blur-xl md:px-10 md:pt-8">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="font-heading text-[22px] font-extrabold tracking-tight text-slate-900 md:text-[28px]">
                Knowledge
              </h1>
              <p className="mt-1 text-[13px] leading-relaxed text-slate-500 md:text-sm">
                {loading ? "Loading the brain…" : `${entries.length} entries the brain is allowed to answer from.`}
              </p>
            </div>
            <button
              type="button"
              onClick={openNew}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-br from-sky-500 to-sky-600 px-3.5 py-2.5 text-[13px] font-bold text-white shadow-lg shadow-sky-500/25 transition-all hover:brightness-105 active:scale-[0.98]"
            >
              <Plus className="h-4 w-4" strokeWidth={2.6} />
              Add
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 shadow-sm focus-within:border-sky-300">
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search entries…"
              aria-label="Search knowledge entries"
              className="h-10 w-full bg-transparent text-[14px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto pb-0.5">
            {["All", ...CATEGORIES].map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setCategory(name)}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1.5 text-[12px] font-bold transition-colors",
                  category === name
                    ? "bg-sky-600 text-white shadow-sm shadow-sky-600/25"
                    : "bg-white text-slate-500 ring-1 ring-inset ring-slate-200 hover:text-slate-800",
                )}
              >
                {name}
                <span className={cn("ml-1.5 text-[10.5px]", category === name ? "text-sky-100" : "text-slate-400")}>
                  {counts[name] ?? 0}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 md:px-10">
        <div className="mx-auto max-w-3xl space-y-6 pb-6">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-16 text-slate-400">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="text-[13px] font-medium">Loading entries…</span>
            </div>
          ) : groups.length ? (
            groups.map((group) => (
              <section key={group.name}>
                <div className="mb-2.5 flex items-baseline gap-2">
                  <h2 className="font-heading text-[13px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
                    {group.name}
                  </h2>
                  <span className="text-[11px] font-medium text-slate-400">{CATEGORY_BLURB[group.name]}</span>
                </div>
                <div className="space-y-2.5">
                  {group.items.map((entry) => (
                    <EntryCard key={entry.id} entry={entry} onEdit={openEdit} onDelete={deleteEntry} />
                  ))}
                </div>
              </section>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-14 text-center">
              <BookOpen className="mx-auto h-6 w-6 text-slate-300" />
              <p className="mt-3 font-heading text-[15px] font-bold text-slate-700">
                {entries.length ? "Nothing matches that search" : "The brain is empty"}
              </p>
              <p className="mx-auto mt-1 max-w-xs text-[13px] text-slate-500">
                {entries.length
                  ? "Try a different word, or clear the category filter."
                  : "Add the first entry so the team has something to ask."}
              </p>
            </div>
          )}
        </div>
      </div>

      <EntryForm open={formOpen} onOpenChange={setFormOpen} entry={editing} onSave={saveEntry} />
    </div>
  );
}