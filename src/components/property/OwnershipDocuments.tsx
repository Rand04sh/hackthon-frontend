import { useEffect, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import {
  listOwnershipDocuments,
  uploadOwnershipDocuments,
  type OwnershipDocumentInfo,
} from '../../services/ownershipDocuments';

const STATUS_LABELS: Record<string, string> = {
  unsubmitted: 'لم يتم رفع إثبات الملكية بعد.',
  pending: 'إثبات الملكية قيد المراجعة من قبل الإدارة.',
  approved: 'إثبات الملكية موثّق.',
  rejected: 'إثبات الملكية مرفوض. ارفع وثائق جديدة لإعادة التقديم.',
};

export default function OwnershipDocuments({
  propertyId,
  canUpload,
  isAdmin,
  verificationStatus,
}: {
  propertyId: string;
  canUpload: boolean;
  isAdmin: boolean;
  verificationStatus?: string;
}) {
  const [documents, setDocuments] = useState<OwnershipDocumentInfo[]>([]);
  const { hash } = useLocation();
  const [loading, setLoading] = useState(isAdmin);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [status, setStatus] = useState(verificationStatus ?? 'unsubmitted');

  // Only admins may list verification documents; owners never call this endpoint.
  useEffect(() => {
    if (!isAdmin) return;
    let active = true;
    listOwnershipDocuments(propertyId)
      .then((saved) => { if (active) setDocuments(saved); })
      .catch(() => { if (active) setNotice('تعذّر تحميل الوثائق.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [propertyId, isAdmin]);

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
      form.reset();
      setStatus('pending');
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
      <p className="text-sm text-muted">
        {isAdmin
          ? 'وثائق إثبات الملكية تُراجع من قبل الإدارة بشكل مستقل عن نشر الإعلان.'
          : 'وثائق إثبات الملكية تُراجع من قبل الإدارة بشكل مستقل عن نشر الإعلان. يمكنك رفع المستندات هنا، لكن عرضها متاح للإدارة فقط.'}
      </p>
      {isAdmin && (
        loading ? <p className="text-sm text-muted">عم يتم تحميل الوثائق…</p> : documents.length ? (
          <ul className="space-y-2">
            {documents.map((document, index) => (
              <li key={index} className="flex flex-wrap items-center gap-3 rounded-xl bg-background p-3">
                <span className="min-w-0 break-all text-sm text-text" dir="auto">{document.fileName}</span>
                <a href={document.url} target="_blank" rel="noopener noreferrer" className="font-bold text-primary underline">عرض الوثيقة</a>
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-muted">ما في وثيقة مرفوعة لهالإعلان.</p>
      )}
      {canUpload && (
        <>
          <p className="text-sm font-bold text-text">حالة التحقق: {STATUS_LABELS[status] ?? STATUS_LABELS.unsubmitted}</p>
          <form onSubmit={upload} className="grid gap-3">
            <label className="grid gap-1 text-sm font-bold">
              {status === 'unsubmitted' ? 'رفع وثائق إثبات الملكية' : 'استبدال الوثائق'}
              <input name="ownershipDocument" type="file" accept=".pdf,.jpg,.jpeg,.png" multiple required disabled={saving}
                className="max-w-full rounded-lg border border-border bg-background p-2 text-sm" />
            </label>
            <button type="submit" disabled={saving} className="justify-self-start rounded-xl bg-primary px-4 py-2 font-bold text-white disabled:opacity-60">
              {saving ? 'عم يتم الرفع…' : 'رفع الوثائق'}
            </button>
          </form>
        </>
      )}
      {notice && <p role="status" className="text-sm text-muted">{notice}</p>}
    </section>
  );
}
