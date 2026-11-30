import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Bot, LoaderCircle, Send, Trash2 } from 'lucide-react';
import useAssistantChat from '../../hooks/useAssistantChat';
import { formatAssistantPropertyCount } from '../../services/assistantPropertyContext';

export default function SmartSearchAssistant() {
  const [draft, setDraft] = useState('');
  const messagesRef = useRef<HTMLDivElement>(null);
  const {
    messages,
    pending,
    error,
    propertyCount,
    sendMessage,
    clearConversation,
  } = useAssistantChat();

  useEffect(() => {
    messagesRef.current?.scrollTo({
      top: messagesRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages, pending, error]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = draft.trim();
    if (!message || pending) return;
    setDraft('');
    void sendMessage(message);
  }

  return (
    <section
      aria-labelledby="smart-search-title"
      className="mb-7 overflow-hidden rounded-3xl border border-border bg-surface shadow-sm"
    >
      <header className="flex flex-wrap items-center gap-3 border-b border-border p-4 sm:gap-4 sm:p-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
          <Bot size={23} aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 id="smart-search-title" className="text-base font-extrabold text-text sm:text-lg">
              مساعد شفاف الذكي
            </h2>
            <span className="rounded-full bg-secondary/15 px-2.5 py-1 text-[11px] font-bold text-primary">
              باللهجة اللي بترتاحلها
            </span>
          </div>
          <p className="mt-1 text-xs leading-5 text-muted sm:text-sm">
            {propertyCount > 0
              ? `بساعدك حسب ${formatAssistantPropertyCount(propertyCount)}، وبجاوبك على أسئلة السكن كمان.`
              : 'اسأل عن السكن أو الإيجار أو الشراء، واحكي معي بطريقتك.'}
          </p>
        </div>
        <div className="ms-auto flex w-full items-center justify-between gap-2 sm:w-auto">
          <span className="text-xs text-muted">
            {propertyCount > 0 ? `${formatAssistantPropertyCount(propertyCount)} للمقارنة` : 'نصائح عامة للعقارات'}
          </span>
          <button
            type="button"
            onClick={clearConversation}
            disabled={!messages.length && !error && !pending}
            aria-label="حذف المحادثة"
            title="حذف المحادثة"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-muted transition hover:bg-error/10 hover:text-error disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Trash2 size={17} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        ref={messagesRef}
        className="flex max-h-80 min-h-36 flex-col gap-3 overflow-y-auto bg-background/50 p-4 sm:p-5"
        aria-label="المحادثة"
        aria-live="polite"
        aria-relevant="additions"
        dir="rtl"
      >
        {messages.length === 0 && (
          <div className="my-auto rounded-2xl border border-dashed border-border bg-surface p-4 text-sm leading-7 text-muted">
            <p className="font-bold text-text">أهلين فيك 👋</p>
            <p>
              اكتب شو عم تدور عليه، وبساعدك بمقارنة الإعلانات المنشورة أو باختيار
              بيت مناسب. ما في أسئلة جاهزة—اسأل بطريقتك.
            </p>
          </div>
        )}

        {messages.map((message, index) => (
          <p
            className={`w-fit max-w-[92%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 text-sm leading-7 ${
              message.role === 'user'
                ? 'self-start rounded-tr-sm bg-primary text-white'
                : 'self-end rounded-tl-sm bg-surface text-text shadow-sm'
            }`}
            key={`${index}-${message.role}`}
            dir="auto"
          >
            {message.content}
          </p>
        ))}
        {pending && (
          <p className="flex items-center gap-2 self-end text-xs text-muted" role="status">
            <LoaderCircle size={15} className="animate-spin" aria-hidden="true" />
            عم حضّرلك جواب...
          </p>
        )}
        {error && (
          <p className="w-fit max-w-full self-end rounded-xl bg-error/10 px-3 py-2 text-sm text-error" role="alert">
            {error}
          </p>
        )}
      </div>

      <form className="flex items-end gap-2 border-t border-border p-3 sm:gap-3 sm:p-4" onSubmit={handleSubmit}>
        <textarea
          aria-label="اكتب رسالتك للمساعد"
          maxLength={2000}
          rows={1}
          placeholder="اكتب رسالتك..."
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }
          }}
          className="min-h-12 min-w-0 flex-1 resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm leading-6 text-text placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
        />
        <button
          type="submit"
          disabled={!draft.trim() || pending}
          aria-label="إرسال الرسالة"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send size={18} aria-hidden="true" />
        </button>
      </form>
    </section>
  );
}
