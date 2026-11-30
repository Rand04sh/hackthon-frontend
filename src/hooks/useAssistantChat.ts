import { useEffect, useRef, useState } from 'react';
import {
  sendAssistantMessage,
  type AssistantMessage,
} from '../services/assistantApi';
import { getAssistantPropertyContext } from '../services/assistantPropertyContext';

const MAX_VISIBLE_MESSAGES = 24;
const MAX_MESSAGE_LENGTH = 2000;

export default function useAssistantChat() {
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [propertyCount, setPropertyCount] = useState(0);
  const requestController = useRef<AbortController | null>(null);

  useEffect(() => {
    let active = true;
    getAssistantPropertyContext()
      .then((context) => { if (active) setPropertyCount(context.length); })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  useEffect(() => () => requestController.current?.abort(), []);

  async function sendMessage(rawMessage: string) {
    const message = rawMessage.trim();
    if (!message || pending || requestController.current) return;
    if (message.length > MAX_MESSAGE_LENGTH) {
      setError('سؤالك طويل كتير. اختصره وخليه أقل من 2000 حرف.');
      return;
    }

    const history = messages.slice(-12);
    const userMessage: AssistantMessage = { role: 'user', content: message };
    setMessages((current) => [
      ...current,
      userMessage,
    ].slice(-MAX_VISIBLE_MESSAGES));
    setPending(true);
    setError('');
    const controller = new AbortController();
    requestController.current = controller;

    try {
      const answer = await sendAssistantMessage(
        message,
        history,
        await getAssistantPropertyContext(),
        controller.signal,
      );
      if (controller.signal.aborted) return;
      const assistantMessage: AssistantMessage = { role: 'assistant', content: answer };
      setMessages((current) => [
        ...current,
        assistantMessage,
      ].slice(-MAX_VISIBLE_MESSAGES));
    } catch (caught) {
      if (controller.signal.aborted) return;
      setError(
        caught instanceof Error
          ? caught.message
          : 'تعذر الاتصال بالمساعد. تأكد من تشغيل الخدمة وحاول مرة ثانية.',
      );
    } finally {
      if (requestController.current === controller) {
        requestController.current = null;
        setPending(false);
      }
    }
  }

  function clearConversation() {
    requestController.current?.abort();
    requestController.current = null;
    setMessages([]);
    setPending(false);
    setError('');
  }

  return { messages, pending, error, propertyCount, sendMessage, clearConversation };
}
