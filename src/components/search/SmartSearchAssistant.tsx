import { Bot, Sparkles } from 'lucide-react';

export default function SmartSearchAssistant() {
  return (
    <section
      aria-labelledby="smart-search-title"
      className="mb-7 overflow-hidden rounded-2xl border border-secondary/40 bg-surface shadow-sm"
    >
      <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Bot size={25} aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 id="smart-search-title" className="text-lg font-extrabold text-text">
                مساعد شفاف الذكي
              </h2>
              <span className="rounded-full bg-secondary/15 px-2.5 py-1 text-xs font-bold text-primary">
                قريبًا
              </span>
            </div>
            <p className="mt-1 text-sm leading-6 text-muted">
              احكيلنا شو عم تدور عليه، والمساعد بيساعدك تلاقي خيارات مناسبة.
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-muted">
              <Sparkles size={14} aria-hidden="true" />
              الخدمة غير متوفرة حاليًا؛ استخدم البحث والفلاتر أدناه.
            </p>
          </div>
        </div>

        <form className="flex w-full gap-2 sm:max-w-md" onSubmit={(event) => event.preventDefault()}>
          <input
            type="text"
            aria-label="اكتب طلب البحث الذكي"
            disabled
            placeholder="مثال: سكن عائلي بالدعتور..."
            className="min-w-0 flex-1 rounded-xl border border-border bg-background px-4 py-3 text-sm text-text placeholder:text-muted disabled:cursor-not-allowed disabled:opacity-70"
          />
          <button
            type="submit"
            disabled
            className="shrink-0 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            اسأل
          </button>
        </form>
      </div>
    </section>
  );
}
