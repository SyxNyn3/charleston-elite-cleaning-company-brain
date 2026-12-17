export const SUGGESTED_QUESTIONS = [
  "Do you clean in Summerville?",
  "What's the new customer offer?",
  "Do you do move-out cleans?",
  "How much is a deep clean?",
];

export default function SuggestedChips({ onSelect, busy }) {
  return (
    <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
      {SUGGESTED_QUESTIONS.map((question) => (
        <button
          key={question}
          type="button"
          disabled={busy}
          onClick={() => onSelect(question)}
          className="shrink-0 rounded-full border border-sky-200/80 bg-white/90 px-3.5 py-1.5 text-[12.5px] font-semibold text-sky-800 shadow-sm transition-all hover:border-sky-300 hover:bg-sky-50 active:scale-[0.98] disabled:opacity-50"
        >
          {question}
        </button>
      ))}
    </div>
  );
}