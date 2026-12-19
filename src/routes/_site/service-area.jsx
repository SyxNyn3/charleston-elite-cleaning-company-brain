import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { getPublicSite } from "@/lib/server-fns";
import { findEntry } from "@/lib/public-site";
import PageHeader from "@/components/site/PageHeader";

export const Route = createFileRoute("/_site/service-area")({
  loader: () => getPublicSite(),
  head: () => ({
    meta: [
      { title: "Service area · Charleston Elite Cleaning" },
      {
        name: "description",
        content:
          "Charleston Elite Cleaning serves Summerville, Moncks Corner and Charleston, South Carolina. Weekend appointments are available.",
      },
    ],
  }),
  component: ServiceAreaPage,
});

function ServiceAreaPage() {
  const { area, booking } = Route.useLoaderData();
  const weekend = findEntry(booking, "weekend");
  const howToBook = findEntry(booking, "book");

  return (
    <div>
      <PageHeader eyebrow="Service area" title="Where we clean" />

      <section className="mx-auto w-full max-w-6xl px-5 pt-6">
        <div className="grid gap-3 sm:grid-cols-2">
          {area.map((entry) => (
            <div
              key={entry.title}
              className="flex items-start gap-3 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/80"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-sky-50 text-sky-600">
                <MapPin className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <p className="text-[15px] leading-relaxed text-slate-700">{entry.content}</p>
            </div>
          ))}

          {weekend ? (
            <div className="flex items-start gap-3 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/80">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-sky-50 text-sky-600">
                <CalendarDays className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <p className="text-[15px] leading-relaxed text-slate-700">{weekend.content}</p>
            </div>
          ) : null}
        </div>

        {howToBook ? (
          <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80">
            <h2 className="font-heading text-[18px] font-bold tracking-tight text-slate-900">{howToBook.title}</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{howToBook.content}</p>
            <Link
              to="/quote"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-[15px] font-bold text-primary-foreground shadow-lg shadow-sky-500/25 transition-all hover:brightness-105 active:scale-[0.99]"
            >
              Get a free quote
              <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
            </Link>
          </div>
        ) : null}
      </section>
    </div>
  );
}