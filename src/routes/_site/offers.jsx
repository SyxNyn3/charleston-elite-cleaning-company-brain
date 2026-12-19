import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Tag } from "lucide-react";
import { getPublicSite } from "@/lib/server-fns";
import PageHeader from "@/components/site/PageHeader";

export const Route = createFileRoute("/_site/offers")({
  loader: () => getPublicSite(),
  head: () => ({
    meta: [
      { title: "Offers · Charleston Elite Cleaning" },
      {
        name: "description",
        content:
          "Charleston Elite Cleaning offers: new customers get $20 off their first cleaning, plus a $15 referral credit.",
      },
    ],
  }),
  component: OffersPage,
});

function OffersPage() {
  const { offers } = Route.useLoaderData();

  return (
    <div>
      <PageHeader eyebrow="Offers" title="Current offers" />

      <section className="mx-auto w-full max-w-6xl px-5 pt-6">
        <div className="grid gap-3 sm:grid-cols-2">
          {offers.map((offer) => (
            <article
              key={offer.title}
              className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 md:p-7"
            >
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sky-50 text-sky-600">
                <Tag className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <h2 className="mt-4 font-heading text-[19px] font-extrabold tracking-tight text-slate-900">
                {offer.title}
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{offer.content}</p>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <Link
            to="/quote"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-primary px-7 text-[16px] font-bold text-primary-foreground shadow-lg shadow-sky-500/25 transition-all hover:brightness-105 active:scale-[0.99]"
          >
            Get a free quote
            <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
          </Link>
        </div>
      </section>
    </div>
  );
}