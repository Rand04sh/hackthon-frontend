export type AssistantRole = 'user' | 'assistant';

export interface AssistantMessage {
  role: AssistantRole;
  content: string;
}

export interface AssistantPropertyContext {
  title: string;
  description: string;
  listing_type: 'rent' | 'sale';
  property_type: 'student' | 'family';
  city: string;
  neighborhood: string;
  price: number;
  currency: 'SYP' | 'USD';
  area: number;
  bedrooms: number;
  bathrooms: number;
  floor: number;
  features: string[];
  is_verified: boolean;
}

const apiBaseUrl = (import.meta.env.VITE_ASSISTANT_API_URL || 'http://127.0.0.1:8001')
  .replace(/\/+$/, '');

export async function sendAssistantMessage(
  message: string,
  history: AssistantMessage[],
  properties: AssistantPropertyContext[],
  signal?: AbortSignal,
): Promise<string> {
  let response: Response;
  try {
    response = await fetch(`${apiBaseUrl}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        history: history.slice(-12),
        properties,
      }),
      signal,
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    if (error instanceof TypeError) {
      throw new Error(
        'تعذر الاتصال بخدمة المساعد. تأكد من تشغيل خادم الـAPI.',
        { cause: error },
      );
    }
    throw error;
  }

  switch (response.status) {
    case 422:
      throw new Error('ما قدرت أتعامل مع الطلب. جرّب تختصر سؤالك أو تعيد صياغته.');
    case 429:
      throw new Error('وصلنا للحد المؤقت للطلبات. جرّب مرة ثانية بعد دقيقة.');
    case 502:
      throw new Error('خدمة المساعد ما قدرت تجيب جواب هلق. جرّب مرة ثانية بعد شوي.');
    case 503:
      throw new Error('المساعد مو مهيأ على الخادم. تأكد من إعداد مفتاح الخدمة.');
    case 504:
      throw new Error('تأخر رد المساعد هالمرة. جرّب تبعت سؤالك مرة ثانية.');
  }
  if (!response.ok) {
    throw new Error('صار خطأ غير متوقع بخدمة المساعد. جرّب مرة ثانية بعد شوي.');
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch (error) {
    throw new Error('وصل رد غير مفهوم من المساعد. جرّب مرة ثانية.', { cause: error });
  }
  if (
    typeof data !== 'object' ||
    data === null ||
    !('message' in data) ||
    typeof data.message !== 'string' ||
    !data.message.trim()
  ) {
    throw new Error('وصل رد فاضي أو غير صالح من المساعد. جرّب مرة ثانية.');
  }

  return data.message.trim();
}
