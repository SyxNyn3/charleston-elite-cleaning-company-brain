import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { getPublicSite } from "@/lib/server-fns";
import { findEntry, sortServices } from "@/lib/public-site";
import PageHeader from "@/components/site/PageHeader";
import ServiceCard from "@/components/site/ServiceCard";

export const Route = createFileRoute("/_site/services")({
  loader: () => getPublicSite(),
  head: () => ({
    meta: [
      { title: "Services · Charleston Elite Cleaning" },
      {
        name: "description",
        content:
          "Standard cleaning, deep cleaning, move-in and move-out cleaning, routine maintenance, commercial cleaning and organization services in the Charleston, SC area. Pricing is a free quote per home.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const { services, booking } = Route.useLoaderData();
  const pricing = findEntry(booking, "pricing");
  const servicesList = sortServices(services);

  return (
    <div>
      <PageHeader eyebrow="Services" title="What we clean" intro={pricing?.content} />

      <section className="mx-auto w-full max-w-6xl px-5 pt-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {servicesList.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pt-10">
        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 sm:flex-row sm:items-center">
          <p className="max-w-md text-[15px] leading-relaxed text-slate-600">
            Tell us about your home and what you need — we'll follow up with a free quote.
          </p>
          <Link
            to="/quote"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-[15px] font-bold text-primary-foreground shadow-lg shadow-sky-500/25 transition-all hover:brightness-105 active:scale-[0.99]"
          >
            Get a free quote
            <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
          </Link>
        </div>
      </section>
    </div>
  );
}