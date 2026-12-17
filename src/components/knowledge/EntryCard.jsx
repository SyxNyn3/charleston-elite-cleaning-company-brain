import { Pencil, ShieldQuestion, Trash2 } from "lucide-react";
import CategoryBadge from "@/components/chat/CategoryBadge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function EntryCard({ entry, onEdit, onDelete }) {
  const keywords = (entry.keywords ?? "")
    .split(",")
    .map((word) => word.trim())
    .filter(Boolean);

  return (
    <article className="group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm shadow-slate-900/[0.03] transition-all hover:border-sky-200 hover:shadow-md hover:shadow-sky-500/[0.07]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            <CategoryBadge category={entry.category} />
            {entry.needs_confirmation ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-amber-700 ring-1 ring-inset ring-amber-200">
                <ShieldQuestion className="h-3 w-3" />
                Confirm with Neide
              </span>
            ) : null}
          </div>
          <h3 className="font-heading text-[15px] font-bold leading-snug text-slate-900">{entry.title}</h3>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(entry)}
            aria-label={`Edit ${entry.title}`}
            className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-sky-50 hover:text-sky-700"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <button
                type="button"
                aria-label={`Delete ${entry.title}`}
                className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this entry?</AlertDialogTitle>
                <AlertDialogDescription>
                  “{entry.title}” will stop being an answer in chat. This can’t be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep it</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => onDelete(entry)}
                  className="bg-rose-600 hover:bg-rose-700"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      <p className="mt-2 whitespace-pre-line text-[13.5px] leading-relaxed text-slate-600">{entry.content}</p>

      {keywords.length ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {keywords.map((word) => (
            <span
              key={word}
              className="rounded-md bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-500 ring-1 ring-inset ring-slate-200/80"
            >
              {word}
            </span>
          ))}
        </div>
      ) : null}
    </article>
  );
}