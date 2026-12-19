import { Lock, Mail, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const STATUSES = ["New", "Contacted", "Booked", "Done"];

const STATUS_STYLE = {
  New: "bg-sky-100 text-sky-800",
  Contacted: "bg-amber-100 text-amber-800",
  Booked: "bg-violet-100 text-violet-800",
  Done: "bg-emerald-100 text-emerald-800",
};

const isEmail = (value) => typeof value === "string" && value.includes("@");

export default function QuoteCard({ request, isOwner, onChangeStatus, busy }) {
  const when = request.created_date
    ? new Date(request.created_date).toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : "";

  return (
    <article className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/80">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-heading text-[15px] font-bold text-slate-900">
            {isOwner ? request.name : "Contact details hidden"}
          </p>
          <p className="mt-0.5 text-[12px] font-medium text-slate-400">
            {request.service || "Service not chosen"}
            {when ? ` · ${when}` : ""}
          </p>
        </div>
        <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold", STATUS_STYLE[request.status] ?? "bg-slate-100 text-slate-600")}>
          {request.status ?? "New"}
        </span>
      </div>

      {isOwner ? (
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-slate-600">
          {request.contact ? (
            <span className="inline-flex items-center gap-1.5">
              {isEmail(request.contact) ? <Mail className="h-3.5 w-3.5 text-slate-400" /> : <Phone className="h-3.5 w-3.5 text-slate-400" />}
              {request.contact}
            </span>
          ) : null}
          {request.city ? (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-slate-400" />
              {request.city}
            </span>
          ) : null}
        </div>
      ) : (
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1.5 text-[12px] font-semibold text-slate-500">
          <Lock className="h-3.5 w-3.5" />
          Contact details are visible to the owner only
        </p>
      )}

      <dl className="mt-3 grid gap-1 text-[13px] text-slate-600 sm:grid-cols-2">
        {request.home_size ? (
          <div>
            <dt className="inline font-semibold text-slate-400">Home: </dt>
            <dd className="inline">{request.home_size}</dd>
          </div>
        ) : null}
        {request.timing ? (
          <div>
            <dt className="inline font-semibold text-slate-400">Timing: </dt>
            <dd className="inline">{request.timing}</dd>
          </div>
        ) : null}
      </dl>

      {isOwner && request.notes ? (
        <p className="mt-2 rounded-xl bg-slate-50 px-3 py-2 text-[13px] leading-relaxed text-slate-600">{request.notes}</p>
      ) : null}

      {isOwner ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {STATUSES.map((status) => (
            <button
              key={status}
              type="button"
              disabled={busy || request.status === status}
              onClick={() => onChangeStatus(request.id, status)}
              className={cn(
                "rounded-lg px-2.5 py-1.5 text-[12px] font-bold transition-colors",
                request.status === status
                  ? "bg-slate-900 text-white"
                  : "bg-slate-50 text-slate-500 ring-1 ring-inset ring-slate-200 hover:text-slate-800",
              )}
            >
              {status}
            </button>
          ))}
        </div>
      ) : null}
    </article>
  );
}