import { PRICING_LINE } from "@/lib/public-site";

export default function ServiceCard({ service }) {
  return (
    <article className="flex flex-col rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/80 transition-shadow hover:shadow-md md:p-6">
      <h3 className="font-heading text-[17px] font-bold tracking-tight text-slate-900">{service.title}</h3>
      <p className="mt-2 flex-1 text-[14px] leading-relaxed text-slate-600">{service.content}</p>
      <p className="mt-4 inline-flex w-fit rounded-full bg-sky-50 px-3 py-1.5 text-[12px] font-bold text-sky-700">
        {PRICING_LINE}
      </p>
    </article>
  );
}