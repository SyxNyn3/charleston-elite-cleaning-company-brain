import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, MapPin, Sparkles } from "lucide-react";
import { getPublicSite } from "@/lib/server-fns";
import { findEntry, sortServices } from "@/lib/public-site";
import ServiceCard from "@/components/site/ServiceCard";

export const Route = createFileRoute("/_site/")({
  loader: () => getPublicSite(),
  head: () => ({
    meta: [
      { title: "Charleston Elite Cleaning — Cleaning in Summerville, Moncks Corner & Charleston" },
      {
        name: "description",
        content:
          "Charleston Elite Cleaning is a family business offering residential and commercial cleaning in Summerville, Moncks Corner and Charleston, South Carolina. Get a free quote.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { about, services, area, offers, booking } = Route.useLoaderData();
  const intro = about[0]?.content;
  const weekend = findEntry(booking, "weekend");
  const servicesList = sortServices(services);

  return (
    <div>
      <section className="mx-auto w-full max-w-6xl px-5 pb-4 pt-10 md:pt-16">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-sky-700 ring-1 ring-sky-200">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={2.4} />
          Family business · Charleston, SC
        </span>

        <h1 className="mt-5 max-w-3xl font-heading text-[36px] font-extrabold leading-[1.05] tracking-tight text-slate-900 sm:text-[48px] md:text-[58px]">
          Charleston Elite Cleaning
        </h1>

        {intro ? (
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-slate-600 md:text-[18px]">{intro}</p>
        ) : null}

        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {area.map((entry) => (
            <div
              key={entry.title}
              className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/80"
            >
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-500" strokeWidth={2.2} />
              <p className="text-[14px] leading-relaxed text-slate-700">{entry.content}</p>
            </div>
          ))}
          {weekend ? (
            <div className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/80">
              <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-sky-500" strokeWidth={2.2} />
              <p className="text-[14px] leading-relaxed text-slate-700">{weekend.content}</p>
            </div>
          ) : null}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/quote"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-primary px-7 text-[16px] font-bold text-primary-foreground shadow-lg shadow-sky-500/25 transition-all hover:brightness-105 active:scale-[0.99]"
          >
            Get a free quote
            <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
          </Link>
          <Link
            to="/services"
            className="inline-flex h-14 items-center justify-center rounded-2xl bg-white px-7 text-[16px] font-bold text-slate-700 ring-1 ring-slate-200 transition-colors hover:text-slate-900"
          >
            See our services
          </Link>
        </div>
      </section>

      {servicesList.length ? (
        <section className="mx-auto w-full max-w-6xl px-5 pt-12 md:pt-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-heading text-[26px] font-extrabold tracking-tight text-slate-900 md:text-[32px]">
              What we clean
            </h2>
            <Link to="/services" className="text-[13px] font-bold text-sky-700 hover:text-sky-900">
              All services →
            </Link>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {servicesList.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </section>
      ) : null}

      {offers.length ? (
        <section className="mx-auto w-full max-w-6xl px-5 pt-12 md:pt-16">
          <div className="rounded-3xl bg-gradient-to-br from-sky-500 to-sky-600 p-6 shadow-xl shadow-sky-500/20 md:p-9">
            <h2 className="font-heading text-[22px] font-extrabold tracking-tight text-white md:text-[26px]">
              Current offers
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {offers.map((offer) => (
                <div
                  key={offer.title}
                  className="rounded-2xl bg-white/15 p-4 ring-1 ring-inset ring-white/25 backdrop-blur-sm"
                >
                  <p className="font-heading text-[13px] font-extrabold uppercase tracking-[0.1em] text-sky-50">
                    {offer.title}
                  </p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-white">{offer.content}</p>
                </div>
              ))}
            </div>
            <Link
              to="/offers"
              className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-bold text-sky-50 underline-offset-4 hover:underline"
            >
              See the offers <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.6} />
            </Link>
          </div>
        </section>
      ) : null}
    </div>
  );
}