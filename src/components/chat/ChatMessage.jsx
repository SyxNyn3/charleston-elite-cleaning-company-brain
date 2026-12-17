import { AlertCircle, ShieldQuestion, Sparkles } from "lucide-react";
import CategoryBadge from "@/components/chat/CategoryBadge";

function AssistantBubble({ message }) {
  if (message.unknown) {
    return (
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-amber-100 text-amber-700">
          <AlertCircle className="h-4 w-4" strokeWidth={2.3} />
        </span>
        <div className="max-w-[86%] rounded-2xl rounded-tl-md border border-amber-200 bg-amber-50/80 px-4 py-3">
          <p className="font-heading text-[14px] font-bold text-amber-900">
            That&apos;s not in the brain yet — ask Neide
          </p>
          <p className="mt-1 text-[13px] leading-relaxed text-amber-800/80">
            Logged to Gaps so it can be added to the knowledge base.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-sky-100 text-sky-700">
        <Sparkles className="h-4 w-4" strokeWidth={2.3} />
      </span>
      <div className="max-w-[86%] rounded-2xl rounded-tl-md border border-slate-200/80 bg-white px-4 py-3 shadow-sm shadow-slate-900/[0.03]">
        {message.category ? <CategoryBadge category={message.category} className="mb-2" /> : null}
        <p className="whitespace-pre-line text-[14.5px] leading-relaxed text-slate-700">{message.text}</p>
        {message.needsConfirmation ? (
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-700 ring-1 ring-inset ring-amber-200">
            <ShieldQuestion className="h-3 w-3" />
            Demo placeholder — confirm with Neide
          </p>
        ) : null}
        {message.source ? (
          <p className="mt-2 border-t border-slate-100 pt-2 text-[11px] font-medium text-slate-400">
            From the brain · {message.source}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export function ThinkingBubble() {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-sky-100 text-sky-700">
        <Sparkles className="h-4 w-4" strokeWidth={2.3} />
      </span>
      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-md border border-slate-200/80 bg-white px-4 py-3.5 shadow-sm">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-sky-500"
            style={{ animation: "thinking 1.2s ease-in-out infinite", animationDelay: `${i * 0.16}s` }}
          />
        ))}
        <span className="ml-1 text-[12px] font-medium text-slate-400">Checking the brain…</span>
      </div>
    </div>
  );
}

export default function ChatMessage({ message }) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end fade-up">
        <div className="max-w-[85%] rounded-2xl rounded-br-md bg-gradient-to-br from-sky-500 to-sky-600 px-4 py-2.5 text-[14.5px] leading-relaxed text-white shadow-md shadow-sky-500/20">
          {message.text}
        </div>
      </div>
    );
  }

  return (
    <div className="fade-up">
      <AssistantBubble message={message} />
    </div>
  );
}