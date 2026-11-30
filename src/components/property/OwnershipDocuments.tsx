import { useEffect, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { readOwnershipDocument, saveOwnershipDocument, type OwnershipDocument } from '../../services/ownershipDocuments';

export default function OwnershipDocuments({ propertyId, canUpload }: { propertyId: string; canUpload: boolean }) {
  const [document, setDocument] = useState<OwnershipDocument>();
  const { hash } = useLocation();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;
    readOwnershipDocument(propertyId)
      .then((saved) => { if (active) setDocument(saved); })
      .catch(() => { if (active) setNotice('تعذّر تحميل الوثيقة من المتصفح.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [propertyId]);

  useEffect(() => {
    if (hash === '#ownership-documents') {
      window.document.getElementById('ownership-documents')?.scrollIntoView({ behavior: 'instant' });
    }
  }, [hash, propertyId]);

  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canUpload || saving) return;
    const form = event.currentTarget;
    const file = new FormData(form).get('ownershipDocument');
    if (!(file instanceof File) || !file.size) return;
    setSaving(true);
    setNotice('');
    try {
      const saved = await saveOwnershipDocument(propertyId, file);
      if (!saved) {
        setNotice('اختار ملف PDF أو صورة JPG أو PNG بحجم ٥ ميغابايت أو أقل.');
        return;
      }
      setDocument(saved);
      form.reset();
      setNotice('تم حفظ الوثيقة للمراجعة ضمن الديمو.');
    } catch {
      setNotice('تعذّر حفظ الوثيقة. جرّب مرة تانية.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <section id="ownership-documents" aria-labelledby="ownership-title" className="mt-6 space-y-3 rounded-2xl border border-border bg-surface p-5">
      <h2 id="ownership-title" className="text-xl font-bold text-text">إثبات الملكية</h2>
      <p className="text-sm text-muted">استخدم وثائق تجريبية فقط. الملف محفوظ بهالمتصفح، وللمراجعة سجّل دخول كمدير من نفس المتصفح.</p>
      {loading ? <p className="text-sm text-muted">عم يتم تحميل الوثيقة…</p> : document ? (
        <div className="flex flex-wrap items-center gap-3 rounded-xl bg-background p-3">
          <span className="min-w-0 break-all text-sm text-text" dir="auto">{document.name}</span>
          <a ref={(link) => {
            if (!link) return;
            const url = URL.createObjectURL(document.file);
            link.href = url;
            return () => URL.revokeObjectURL(url);
          }} target="_blank" rel="noopener noreferrer" className="font-bold text-primary underline">عرض الوثيقة</a>
        </div>
      ) : <p className="text-sm text-muted">ما في وثيقة مرفوعة لهالإعلان.</p>}
      {canUpload && (
        <form onSubmit={upload} className="grid gap-3">
          <label className="grid gap-1 text-sm font-bold">
            {document ? 'استبدال الوثيقة' : 'رفع وثيقة إثبات الملكية'}
            <input name="ownershipDocument" type="file" accept=".pdf,.jpg,.jpeg,.png" required disabled={loading || saving}
              className="max-w-full rounded-lg border border-border bg-background p-2 text-sm" />
          </label>
          <button type="submit" disabled={loading || saving} className="justify-self-start rounded-xl bg-primary px-4 py-2 font-bold text-white disabled:opacity-60">
            {saving ? 'عم يتم الحفظ…' : 'حفظ الوثيقة'}
          </button>
        </form>
      )}
      {notice && <p role="status" className="text-sm text-muted">{notice}</p>}
    </section>
  );
}
