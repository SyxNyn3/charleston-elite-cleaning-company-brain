import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import { submitQuoteRequest } from "@/lib/server-fns";

const EMPTY = { name: "", contact: "", city: "", service: "", home_size: "", timing: "", notes: "" };

const FIELD =
  "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-[15px] text-slate-800 placeholder:text-slate-400 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-100";
const LABEL = "mb-1.5 block text-[13px] font-bold text-slate-700";

export default function QuoteForm({ services = [] }) {
  const submit = useServerFn(submitQuoteRequest);
  const [values, setValues] = useState(EMPTY);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const mutation = useMutation({
    mutationFn: (data) => submit({ data }),
    onSuccess: () => setDone(true),
    onError: () => setError("That didn't send. Please try again."),
  });

  const set = (key) => (event) => setValues((current) => ({ ...current, [key]: event.target.value }));

  const onSubmit = (event) => {
    event.preventDefault();
    setError("");
    if (!values.name.trim() || !values.contact.trim()) {
      setError("Please add your name and a phone number or email.");
      return;
    }
    mutation.mutate(values);
  };

  if (done) {
    return (
      <div className="rounded-3xl bg-white p-7 text-center shadow-sm ring-1 ring-slate-200/80 sm:p-10">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
        <h2 className="mt-4 font-heading text-[22px] font-extrabold tracking-tight text-slate-900">Request received</h2>
        <p className="mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-slate-600">
          Thanks{values.name.trim() ? `, ${values.name.trim()}` : ""}! Your request is in, and a free quote for your
          home will follow.
        </p>
        <p className="mx-auto mt-5 max-w-xs text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
          Demo only — nothing was sent to the business
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/80 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={LABEL} htmlFor="quote-name">
            Your name
          </label>
          <input id="quote-name" value={values.name} onChange={set("name")} placeholder="Jamie Rivers" className={FIELD} />
        </div>
        <div>
          <label className={LABEL} htmlFor="quote-contact">
            Phone or email
          </label>
          <input
            id="quote-contact"
            value={values.contact}
            onChange={set("contact")}
            placeholder="jamie@example.com"
            className={FIELD}
          />
        </div>
        <div>
          <label className={LABEL} htmlFor="quote-city">
            City
          </label>
          <input id="quote-city" value={values.city} onChange={set("city")} placeholder="Summerville" className={FIELD} />
        </div>
        <div>
          <label className={LABEL} htmlFor="quote-service">
            Service wanted
          </label>
          <select id="quote-service" value={values.service} onChange={set("service")} className={FIELD}>
            <option value="">Choose a service</option>
            {services.map((service) => (
              <option key={service.title} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
        <div>
          <label className={LABEL} htmlFor="quote-size">
            Home size or type
          </label>
          <input
            id="quote-size"
            value={values.home_size}
            onChange={set("home_size")}
            placeholder="3 bed, 2 bath house"
            className={FIELD}
          />
        </div>
        <div>
          <label className={LABEL} htmlFor="quote-timing">
            Preferred timing
          </label>
          <input
            id="quote-timing"
            value={values.timing}
            onChange={set("timing")}
            placeholder="A weekend, next month"
            className={FIELD}
          />
        </div>
      </div>

      <div className="mt-4">
        <label className={LABEL} htmlFor="quote-notes">
          Anything else we should know?
        </label>
        <textarea
          id="quote-notes"
          value={values.notes}
          onChange={set("notes")}
          rows={3}
          placeholder="Pets, parking, the rooms you care about most…"
          className={`${FIELD} resize-none`}
        />
      </div>

      {error ? <p className="mt-3 text-[13px] font-semibold text-destructive">{error}</p> : null}

      <button
        type="submit"
        disabled={mutation.isPending}
        className="mt-5 inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-primary text-[15px] font-bold text-primary-foreground shadow-lg shadow-sky-500/25 transition-all hover:brightness-105 active:scale-[0.99] disabled:opacity-70"
      >
        {mutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {mutation.isPending ? "Sending…" : "Request my free quote"}
      </button>

      <p className="mt-3 text-center text-[12px] leading-relaxed text-slate-400">
        We never ask for a password or payment details on this form.
      </p>
    </form>
  );
}