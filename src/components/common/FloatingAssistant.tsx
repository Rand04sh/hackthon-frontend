import { useState } from 'react';
import { Bot, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import './FloatingAssistant.css';

export default function FloatingAssistant() {
  const [open, setOpen] = useState(false);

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
              <span>قريبًا</span>
            </div>
            <button
              type="button"
              className="floating-assistant__close"
              aria-label="إغلاق المساعد"
              onClick={() => setOpen(false)}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <p>الخدمة غير متوفرة حاليًا. يمكنك البحث عن العقارات باستخدام الفلاتر.</p>
          <Link to="/search" onClick={() => setOpen(false)}>
            استعرض العقارات
          </Link>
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
