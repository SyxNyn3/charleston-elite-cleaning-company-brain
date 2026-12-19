import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, ReceiptText } from "lucide-react";
import { getPublicSite } from "@/lib/server-fns";
import { findEntry, sortServices } from "@/lib/public-site";
import PageHeader from "@/components/site/PageHeader";
import QuoteForm from "@/components/site/QuoteForm";

export const Route = createFileRoute("/_site/quote")({
  loader: () => getPublicSite(),
  head: () => ({
    meta: [
      { title: "Get a free quote · Charleston Elite Cleaning" },
      {
        name: "description",
        content:
          "Tell us about your home and what you need, and Charleston Elite Cleaning will follow up with a free quote. Weekend appointments available.",
      },
    ],
  }),
  component: QuotePage,
});

function QuotePage() {
  const { services, booking } = Route.useLoaderData();
  const pricing = findEntry(booking, "pricing");
  const weekend = findEntry(booking, "weekend");

  return (
    <div>
      <PageHeader eyebrow="Free quote" title="Get a free quote" intro={pricing?.content} />

      <section className="mx-auto grid w-full max-w-6xl gap-4 px-5 pt-6 lg:grid-cols-[1.6fr_1fr] lg:items-start">
        <QuoteForm services={sortServices(services)} />

        <aside className="space-y-3">
          {weekend ? (
            <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/80">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-sky-50 text-sky-600">
                <CalendarDays className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <p className="mt-3 font-heading text-[14px] font-bold text-slate-900">Timing</p>
              <p className="mt-1 text-[14px] leading-relaxed text-slate-600">{weekend.content}</p>
            </div>
          ) : null}

          <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/80">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-sky-50 text-sky-600">
              <ReceiptText className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <p className="mt-3 font-heading text-[14px] font-bold text-slate-900">What happens next</p>
            <p className="mt-1 text-[14px] leading-relaxed text-slate-600">
              Your request goes straight to the team. We'll follow up with a free quote for your home.
            </p>
          </div>

          <p className="rounded-2xl bg-slate-100/80 px-4 py-3 text-[12px] font-semibold leading-relaxed text-slate-500">
            Demo site: requests are stored in this demo only and are not sent to the real business.
          </p>
        </aside>
      </section>
    </div>
  );
}