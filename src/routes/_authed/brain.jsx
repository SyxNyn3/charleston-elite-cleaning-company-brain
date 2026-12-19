import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import ChatMessage, { ThinkingBubble } from "@/components/chat/ChatMessage";
import Composer from "@/components/chat/Composer";
import SuggestedChips from "@/components/chat/SuggestedChips";
import { askBrain } from "@/lib/server-fns";

export const Route = createFileRoute("/_authed/brain")({
  head: () => ({ meta: [{ title: "Chat · Company Brain" }] }),
  component: ChatScreen,
});

const WELCOME = {
  id: "welcome",
  role: "assistant",
  text: "Hi! I'm the Charleston Elite Company Brain. I only answer from our own knowledge base — services, service area, booking, offers and team procedures. If something isn't in there, I'll say so and log it for Neide.",
};

function ChatScreen() {
  const [messages, setMessages] = useState([WELCOME]);
  const endRef = useRef(null);
  const ask = useServerFn(askBrain);

  const mutation = useMutation({
    mutationFn: (question) => ask({ data: { question } }),
    onSuccess: (result) => {
      setMessages((current) => [
        ...current,
        result.answered
          ? {
              id: `a-${Date.now()}`,
              role: "assistant",
              category: result.category,
              text: result.answer,
              source: result.source,
              needsConfirmation: result.needsConfirmation,
            }
          : { id: `a-${Date.now()}`, role: "assistant", unknown: true, text: "" },
      ]);
    },
    onError: () => toast.error("The brain didn't answer. Try that again in a moment."),
  });

  const busy = mutation.isPending;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, busy]);

  const send = (question) => {
    if (busy) return;
    setMessages((current) => [...current, { id: `u-${Date.now()}`, role: "user", text: question }]);
    mutation.mutate(question);
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 px-4 pb-3 pt-5 md:px-10 md:pt-8">
        <div className="mx-auto flex max-w-3xl items-end justify-between gap-4">
          <div>
            <h1 className="font-heading text-[22px] font-extrabold tracking-tight text-slate-900 md:text-[28px]">
              Ask the brain
            </h1>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-500 md:text-sm">
              Straight answers from the Charleston Elite knowledge base. No guesses, ever.
            </p>
          </div>
          <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-sky-700 ring-1 ring-sky-200 md:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Private
          </span>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 md:px-10">
        <div className="mx-auto flex max-w-3xl flex-col gap-4 pb-6">
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
          {busy ? <ThinkingBubble /> : null}
          <div ref={endRef} />
        </div>
      </div>

      <div className="shrink-0 border-t border-slate-200/70 bg-white/70 px-4 pb-3 pt-3 backdrop-blur-xl md:px-10 md:pb-5">
        <div className="mx-auto max-w-3xl space-y-2.5">
          <SuggestedChips onSelect={send} busy={busy} />
          <Composer onSend={send} busy={busy} />
          <p className="text-center text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400 md:text-left">
            Demo built by Built by Sixnyn
          </p>
        </div>
      </div>
    </div>
  );
}