import { useCallback, useRef, useState } from 'react';
import { apiPost } from '../lib/api';

export type ChatRole = 'user' | 'bot' | 'error';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  text: string;
  created_at: string;
  failed?: boolean;
}

interface ChatResponse {
  answer: string;
}

export interface UseChatReturn {
  messages: ChatMessage[];
  sending: boolean;
  send: (text: string) => Promise<void>;
  retry: (messageId: string) => Promise<void>;
  reset: () => void;
}

function makeId(): string {
  return `m_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function useChat(weddingId: string): UseChatReturn {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sending, setSending] = useState(false);
  const lastUserTextRef = useRef<Record<string, string>>({});

  const askBackend = useCallback(
    async (question: string): Promise<string> => {
      const res = await apiPost<ChatResponse>('/chat/v2', {
        wedding_id: weddingId,
        question,
      });
      const answer = (res?.answer ?? '').trim();
      if (!answer) throw new Error('Munshi returned an empty answer.');
      return answer;
    },
    [weddingId]
  );

  const send = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text || sending) return;

      const userId = makeId();
      lastUserTextRef.current[userId] = text;
      const now = new Date().toISOString();

      setMessages(prev => [
        ...prev,
        { id: userId, role: 'user', text, created_at: now },
      ]);
      setSending(true);

      try {
        const answer = await askBackend(text);
        setMessages(prev => [
          ...prev,
          {
            id: makeId(),
            role: 'bot',
            text: answer,
            created_at: new Date().toISOString(),
          },
        ]);
      } catch (e: any) {
        setMessages(prev => [
          ...prev,
          {
            id: makeId(),
            role: 'error',
            text:
              e?.message && typeof e.message === 'string'
                ? e.message
                : 'Munshi is unreachable. Tap to retry.',
            created_at: new Date().toISOString(),
            failed: true,
          },
        ]);
      } finally {
        setSending(false);
      }
    },
    [askBackend, sending]
  );

  const retry = useCallback(
    async (messageId: string) => {
      // Find the user message that came before this error to resend.
      const errorIdx = messages.findIndex(m => m.id === messageId);
      if (errorIdx < 0) return;

      let userText: string | undefined;
      for (let i = errorIdx - 1; i >= 0; i--) {
        if (messages[i].role === 'user') {
          userText = messages[i].text;
          break;
        }
      }
      if (!userText) return;

      // Drop the error bubble and re-send.
      setMessages(prev => prev.filter(m => m.id !== messageId));
      await send(userText);
    },
    [messages, send]
  );

  const reset = useCallback(() => {
    setMessages([]);
  }, []);

  return { messages, sending, send, retry, reset };
}
