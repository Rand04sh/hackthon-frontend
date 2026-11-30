import { useEffect, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import {
  listOwnershipDocuments,
  uploadOwnershipDocuments,
  type OwnershipDocumentInfo,
} from '../../services/ownershipDocuments';

export default function OwnershipDocuments({ propertyId, canUpload }: { propertyId: string; canUpload: boolean }) {
  const [documents, setDocuments] = useState<OwnershipDocumentInfo[]>([]);
  const { hash } = useLocation();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;
    listOwnershipDocuments(propertyId)
      .then((saved) => { if (active) setDocuments(saved); })
      .catch(() => { if (active) setNotice('تعذّر تحميل الوثائق.'); })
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
    const files = [...new FormData(form).getAll('ownershipDocument')]
      .filter((entry): entry is File => entry instanceof File && entry.size > 0);
    if (!files.length) return;
    setSaving(true);
    setNotice('');
    try {
      const saved = await uploadOwnershipDocuments(propertyId, files);
      if (!saved) {
        setNotice('تعذّر رفع الوثيقة. تأكد من نوع الملف (PDF أو JPG أو PNG) وحجمه.');
        return;
      }
      setDocuments(await listOwnershipDocuments(propertyId));
      form.reset();
      setNotice('تم رفع الوثيقة وإرسالها للمراجعة.');
    } catch {
      setNotice('تعذّر حفظ الوثيقة. جرّب مرة تانية.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <section id="ownership-documents" aria-labelledby="ownership-title" className="mt-6 space-y-3 rounded-2xl border border-border bg-surface p-5">
      <h2 id="ownership-title" className="text-xl font-bold text-text">إثبات الملكية</h2>
      <p className="text-sm text-muted">وثائق إثبات الملكية مرفوعة للإدارة ضمن مراجعة الإعلان.</p>
      {loading ? <p className="text-sm text-muted">عم يتم تحميل الوثائق…</p> : documents.length ? (
        <ul className="space-y-2">
          {documents.map((document, index) => (
            <li key={index} className="flex flex-wrap items-center gap-3 rounded-xl bg-background p-3">
              <span className="min-w-0 break-all text-sm text-text" dir="auto">{document.fileName}</span>
              <a href={document.url} target="_blank" rel="noopener noreferrer" className="font-bold text-primary underline">عرض الوثيقة</a>
            </li>
          ))}
        </ul>
      ) : <p className="text-sm text-muted">ما في وثيقة مرفوعة لهالإعلان.</p>}
      {canUpload && (
        <form onSubmit={upload} className="grid gap-3">
          <label className="grid gap-1 text-sm font-bold">
            {documents.length ? 'استبدال الوثائق' : 'رفع وثائق إثبات الملكية'}
            <input name="ownershipDocument" type="file" accept=".pdf,.jpg,.jpeg,.png" multiple required disabled={loading || saving}
              className="max-w-full rounded-lg border border-border bg-background p-2 text-sm" />
          </label>
          <button type="submit" disabled={loading || saving} className="justify-self-start rounded-xl bg-primary px-4 py-2 font-bold text-white disabled:opacity-60">
            {saving ? 'عم يتم الرفع…' : 'رفع الوثائق'}
          </button>
        </form>
      )}
      {notice && <p role="status" className="text-sm text-muted">{notice}</p>}
    </section>
  );
}
