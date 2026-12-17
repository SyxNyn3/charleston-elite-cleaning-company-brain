import { useState } from "react";
import { ArrowUp } from "lucide-react";

export default function Composer({ onSend, busy }) {
  const [text, setText] = useState("");

  const submit = (event) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    onSend(trimmed);
    setText("");
  };

  return (
    <form onSubmit={submit} className="flex items-end gap-2">
      <div className="flex flex-1 items-center rounded-2xl border border-slate-200 bg-white px-4 py-1 shadow-sm transition-shadow focus-within:border-sky-300 focus-within:shadow-md focus-within:shadow-sky-500/10">
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Ask about services, area, booking, offers…"
          className="h-11 w-full bg-transparent text-[14.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
          aria-label="Ask the company brain"
        />
      </div>
      <button
        type="submit"
        disabled={busy || !text.trim()}
        className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-sky-500 to-sky-600 text-white shadow-lg shadow-sky-500/25 transition-all hover:brightness-105 active:scale-95 disabled:opacity-40 disabled:shadow-none"
        aria-label="Send question"
      >
        <ArrowUp className="h-5 w-5" strokeWidth={2.5} />
      </button>
    </form>
  );
}