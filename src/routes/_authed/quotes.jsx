import { useMemo, useState } from "react";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Inbox, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { listQuoteRequests, updateQuoteStatus } from "@/lib/server-fns";
import QuoteCard from "@/components/quotes/QuoteCard";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authed/quotes")({
  head: () => ({ meta: [{ title: "Quote requests · Company Brain" }] }),
  loader: () => listQuoteRequests(),
  component: QuotesScreen,
});

const FILTERS = ["All", "New", "Contacted", "Booked", "Done"];

function QuotesScreen() {
  const { isOwner, requests } = Route.useLoaderData();
  const router = useRouter();
  const update = useServerFn(updateQuoteStatus);
  const [filter, setFilter] = useState("All");

  const mutation = useMutation({
    mutationFn: (vars) => update({ data: vars }),
    onSuccess: () => router.invalidate(),
    onError: () => toast.error("That didn't save. Try again."),
  });

  const visible = useMemo(
    () => (filter === "All" ? requests : requests.filter((request) => (request.status ?? "New") === filter)),
    [requests, filter],
  );

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 border-b border-slate-200/70 bg-white/50 px-4 pb-3 pt-5 backdrop-blur-xl md:px-10 md:pt-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-heading text-[22px] font-extrabold tracking-tight text-slate-900 md:text-[28px]">
            Quote requests
          </h1>
          <p className="mt-1 text-[13px] leading-relaxed text-slate-500 md:text-sm">
            {isOwner
              ? `${requests.length} ${requests.length === 1 ? "request" : "requests"} from the public quote form.`
              : "Contact details are visible to the owner only."}
          </p>

          <div className="no-scrollbar mt-4 flex gap-1.5 overflow-x-auto pb-0.5">
            {FILTERS.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setFilter(name)}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1.5 text-[12px] font-bold transition-colors",
                  filter === name
                    ? "bg-sky-600 text-white shadow-sm shadow-sky-600/25"
                    : "bg-white text-slate-500 ring-1 ring-inset ring-slate-200 hover:text-slate-800",
                )}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 md:px-10">
        <div className="mx-auto max-w-3xl space-y-2.5 pb-6">
          {mutation.isPending ? (
            <div className="flex items-center gap-2 text-[12px] font-semibold text-slate-400">
              <Loader2 className="h-3.5 w-3.5 animate-spin" /> Saving…
            </div>
          ) : null}

          {visible.length ? (
            visible.map((request) => (
              <QuoteCard
                key={request.id}
                request={request}
                isOwner={isOwner}
                busy={mutation.isPending}
                onChangeStatus={(id, status) => mutation.mutate({ id, status })}
              />
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-14 text-center">
              <Inbox className="mx-auto h-6 w-6 text-slate-300" />
              <p className="mt-3 font-heading text-[15px] font-bold text-slate-700">
                {requests.length ? "Nothing in this stage" : "No quote requests yet"}
              </p>
              <p className="mx-auto mt-1 max-w-xs text-[13px] text-slate-500">
                {requests.length
                  ? "Try another stage, or pick All."
                  : "Requests from the public quote form land here."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}