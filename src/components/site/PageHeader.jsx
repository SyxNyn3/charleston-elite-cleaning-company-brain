export default function PageHeader({ eyebrow, title, intro }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-2 pt-10 md:pt-16">
      {eyebrow ? (
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-600">{eyebrow}</p>
      ) : null}
      <h1 className="mt-2 max-w-2xl font-heading text-[32px] font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-[40px] md:text-[46px]">
        {title}
      </h1>
      {intro ? <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-slate-600 md:text-[17px]">{intro}</p> : null}
    </div>
  );
}