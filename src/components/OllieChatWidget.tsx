import React, { useEffect, useMemo, useRef, useState } from 'react';
import { UnitConfig, UnitId } from '../types';
import { OllieLogo } from './OllieMascot';

interface OllieChatWidgetProps {
  units: Record<UnitId, UnitConfig>;
  activeUnit: UnitConfig;
  studentName: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

function buildCurriculumKnowledge(units: Record<UnitId, UnitConfig>): string {
  return Object.values(units)
    .map((u) => {
      const vocabLines = u.vocab
        .map(
          (v) =>
            `- ${v.word} ${v.ipa} (${v.pos}): "${v.meaningVi}" | EN: ${v.definitionEn} | Ex: "${v.example}"`
        )
        .join('\n');

      const songsText = u.songs
        .map((s) => {
          const lyrics = s.verses.map((vs) => vs.lines.join(' / ')).join(' // ');
          return `* Song "${s.title}": ${lyrics}`;
        })
        .join('\n');

      const quizText = u.songQuizQuestions
        .map((q) => `* Quiz "${q.promptLine}" -> Answer: ${q.answerWord} (Full: ${q.fullLine})`)
        .join('\n');

      const storyText = u.story.scenes
        .map((sc) => `Scene ${sc.id} (${sc.title}): ${sc.lines.join(' ')}`)
        .join('\n');

      return `[${u.title} - ${u.subtitle}]\nVOCABULARY:\n${vocabLines}\nSONGS:\n${songsText}\nLYRIC QUIZ:\n${quizText}\nSTORY "${u.story.title}":\n${storyText}`;
    })
    .join('\n\n');
}

export const OllieChatWidget: React.FC<OllieChatWidgetProps> = ({
  units,
  activeUnit,
  studentName,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: `Chào ${studentName}! Mình là cú Ollie đây 🦉 Bé đang học ${activeUnit.title}. Bé cần mình gợi ý từ vựng, cách đọc hay bài tập nào thì nhắn cho Ollie nhé!`,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const curriculumKnowledge = useMemo(() => buildCurriculumKnowledge(units), [units]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isLoading]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isOpen]);

  const sendMessage = async (textToSend?: string) => {
    const cleanText = (textToSend ?? input).trim();
    if (!cleanText || isLoading) return;

    if (!textToSend) setInput('');

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      text: cleanText,
    };

    const historyForApi = messages
      .filter((m) => m.id !== 'welcome' && !m.isError)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/ollie-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: cleanText,
          history: historyForApi,
          activeUnitTitle: activeUnit.title,
          studentName,
          curriculumKnowledge,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Ollie chưa phản hồi được. Bé thử lại sau vài giây nhé!');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `m_${Date.now()}`,
          role: 'model',
          text: data.reply!,
        },
      ]);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Không thể kết nối với trợ lý Ollie. Bé kiểm tra mạng rồi thử lại nhé!';
      setMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          role: 'model',
          text: message,
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: `Chào ${studentName}! Ollie đã sẵn sàng hỗ trợ bài học ${activeUnit.title}. Bé muốn hỏi gì nào?`,
      },
    ]);
  };

  const quickPrompts = [
    `Gợi ý từ vựng ${activeUnit.shortLabel}`,
    `Tóm tắt truyện ${activeUnit.story.title}`,
    `Giúp em làm quiz bài hát ${activeUnit.shortLabel}`,
  ];

  return (
    <div className="no-print fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* Chat Popup Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Ollie AI Tutor Chat"
          className="w-[calc(100vw-2rem)] sm:w-[390px] h-[480px] max-h-[calc(100vh-6.5rem)] bg-white rounded-3xl border-2 border-orange-500 shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-orange-600 text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0">
                <OllieLogo className="w-8 h-8" />
              </div>
              <div className="min-w-0">
                <div className="font-extrabold text-sm leading-tight truncate">
                  Ollie AI Tutor
                </div>
                <div className="text-[11px] font-semibold text-orange-100 truncate">
                  {activeUnit.title}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleClearChat}
                className="px-2.5 py-1 rounded-lg bg-orange-700 hover:bg-orange-800 text-xs font-bold cursor-pointer"
                title="Bắt đầu cuộc trò chuyện mới"
              >
                Mới
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Đóng khung chat"
                className="w-7 h-7 rounded-lg bg-orange-700 hover:bg-orange-800 font-extrabold text-base flex items-center justify-center cursor-pointer"
              >
                ×
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-orange-50/40"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-end gap-2 ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.role === 'model' && (
                  <div className="w-7 h-7 rounded-full bg-white border border-orange-300 flex items-center justify-center shrink-0">
                    <OllieLogo className="w-6 h-6" />
                  </div>
                )}

                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-orange-600 text-white font-semibold rounded-br-sm'
                      : msg.isError
                        ? 'bg-red-50 border border-red-300 text-red-800 font-semibold rounded-bl-sm'
                        : 'bg-white border border-orange-200 text-slate-800 rounded-bl-sm shadow-xs'
                  }`}
                >
                  <div>{msg.text}</div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-end gap-2 justify-start">
                <div className="w-7 h-7 rounded-full bg-white border border-orange-300 flex items-center justify-center shrink-0">
                  <OllieLogo className="w-6 h-6" />
                </div>
                <div className="bg-white border border-orange-200 rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs font-bold text-orange-700">
                  Ollie đang tìm gợi ý cho bé...
                </div>
              </div>
            )}

            {/* Quick Suggestion Buttons when conversation just started */}
            {messages.length <= 1 && !isLoading && (
              <div className="pt-1 flex flex-wrap gap-1.5">
                {quickPrompts.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="text-xs font-bold px-3 py-1.5 rounded-xl bg-white border border-orange-300 text-orange-800 hover:bg-orange-100 transition-colors cursor-pointer text-left"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Hỏi Ollie về bài học..."
              disabled={isLoading}
              className="flex-1 min-w-0 px-3.5 py-2 rounded-xl border border-slate-300 focus:border-orange-600 focus:outline-none text-sm font-medium text-slate-900 disabled:bg-slate-100"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:bg-slate-300 text-white font-extrabold text-sm transition-colors cursor-pointer shrink-0"
            >
              Gửi
            </button>
          </form>
        </div>
      )}

      {/* Small Circular Ollie Mascot Trigger Button at Bottom-Right */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        title="Hỏi Cú Ollie AI"
        aria-label={isOpen ? 'Đóng trợ lý Cú Ollie' : 'Mở chat với Cú Ollie'}
        className="w-14 h-14 rounded-full bg-white border-[3px] border-orange-600 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer focus:outline-none focus:ring-4 focus:ring-orange-300"
      >
        <OllieLogo className="w-11 h-11" />
      </button>
    </div>
  );
};
