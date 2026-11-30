import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Bot, Send, Trash2, X } from 'lucide-react';
import useAssistantChat from '../../hooks/useAssistantChat';
import { formatAssistantPropertyCount } from '../../services/assistantPropertyContext';
import './FloatingAssistant.css';

export default function FloatingAssistant() {
  const [open, setOpen] = useState(false);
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
  }, [messages, pending, error, open]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = draft.trim();
    if (!message || pending) return;
    setDraft('');
    void sendMessage(message);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <aside className="floating-assistant">
      {open && (
        <section
          className="floating-assistant__panel"
          role="dialog"
          aria-labelledby="floating-assistant-title"
        >
          <div className="floating-assistant__heading">
            <span className="floating-assistant__icon">
              <Bot size={21} aria-hidden="true" />
            </span>
            <div>
              <h2 id="floating-assistant-title">مساعد شفاف الذكي</h2>
              <span>
                {propertyCount > 0
                  ? `مطلع على ${formatAssistantPropertyCount(propertyCount)}`
                  : 'مساعدك للسكن والعقارات'}
              </span>
            </div>
            <button
              type="button"
              className="floating-assistant__clear"
              aria-label="حذف المحادثة"
              title="حذف المحادثة"
              disabled={!messages.length && !error && !pending}
              onClick={clearConversation}
            >
              <Trash2 size={17} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="floating-assistant__close"
              aria-label="إغلاق المساعد"
              onClick={() => setOpen(false)}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <div
            className="floating-assistant__messages"
            aria-label="المحادثة"
            aria-live="polite"
            ref={messagesRef}
            dir="rtl"
          >
            {messages.length === 0 && (
              <div className="floating-assistant__intro">
                <strong>أهلين فيك!</strong>
                <p>
                  احكيلي شو عم تدور عليه بطريقتك. بقدر أساعدك بمعلومات الإعلانات
                  المنشورة أو بنصائح عامة للسكن.
                </p>
              </div>
            )}
            {messages.map((message, index) => (
              <p
                className={`floating-assistant__message floating-assistant__message--${message.role}`}
                key={`${index}-${message.role}`}
                dir="auto"
              >
                {message.content}
              </p>
            ))}
            {pending && (
              <p className="floating-assistant__status" role="status">
                عم حضّرلك جواب...
              </p>
            )}
            {error && <p className="floating-assistant__error" role="alert">{error}</p>}
          </div>
          <form className="floating-assistant__form" onSubmit={handleSubmit} dir="rtl">
            <textarea
              aria-label="اكتب سؤالك عن العقارات"
              maxLength={2000}
              placeholder="اكتب رسالتك..."
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleKeyDown}
              rows={2}
            />
            <button type="submit" aria-label="إرسال السؤال" disabled={!draft.trim() || pending}>
              <Send size={17} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
      <button
        type="button"
        className="floating-assistant__trigger"
        aria-label={open ? 'إغلاق مساعد البحث الذكي' : 'فتح مساعد البحث الذكي'}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <X size={23} aria-hidden="true" /> : <Bot size={25} aria-hidden="true" />}
      </button>
    </aside>
  );
}
