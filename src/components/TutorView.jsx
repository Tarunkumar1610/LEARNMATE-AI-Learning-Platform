import React, { useEffect, useRef, useState } from 'react';
import {
  Send,
  Plus,
  MessageSquare,
  Trash2,
  Bookmark,
  BookmarkCheck,
  Info,
  Loader2,
  Sparkles,
} from 'lucide-react';
import RichText from './RichText.jsx';
import { SUBJECTS } from '../data/subjects.js';
import { askTutor, checkTutorHealth } from '../utils/tutorEngine.js';

const STARTER_PROMPTS = [
  'Explain determinants geometrically in simple terms',
  'Why is binary search O(log n)? Walk me through an example',
  'How does Newton’s Second Law connect force, mass, and acceleration?',
  'Quiz me gently on key concepts in my active subjects',
];

export default function TutorView({
  conversations,
  activeConversationId,
  onSelectConversation,
  onCreateConversation,
  onUpdateConversation,
  onDeleteConversation,
  profile,
  pendingPrompt,
  onClearPendingPrompt,
  onSaveItem,
  savedItems,
}) {
  const [input, setInput] = useState('');
  const [subject, setSubject] = useState(profile.subjects?.[0] || 'mathematics');
  const [loading, setLoading] = useState(false);
  const [tutorMode, setTutorMode] = useState('checking'); // checking | live | demo
  const [error, setError] = useState('');
  const endRef = useRef(null);

  const activeConv =
    conversations.find((c) => c.id === activeConversationId) || conversations[0] || null;

  useEffect(() => {
    checkTutorHealth().then((health) => {
      setTutorMode(health.mode === 'live' ? 'live' : 'demo');
    });
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages?.length, loading]);

  useEffect(() => {
    if (pendingPrompt?.prompt) {
      sendMessage(pendingPrompt.prompt, {
        subject: pendingPrompt.subject,
        topic: pendingPrompt.topic,
        missedQuestion: pendingPrompt.missedQuestion,
      });
      onClearPendingPrompt();
    }
  }, [pendingPrompt]);

  const subjectLabel =
    SUBJECTS.find((s) => s.id === subject)?.name || subject || 'General Studies';

  const sendMessage = async (text, extraContext = {}) => {
    const trimmed = (text || '').trim();
    if (!trimmed || loading) return;

    setError('');
    setInput('');

    let targetConv = activeConv;
    if (!targetConv) {
      targetConv = onCreateConversation({
        title: trimmed.slice(0, 42) + (trimmed.length > 42 ? '…' : ''),
        subject: extraContext.subject || subjectLabel,
      });
    }

    const userMsg = {
      id: `msg-${Date.now()}-u`,
      role: 'user',
      content: trimmed,
      createdAt: new Date().toISOString(),
    };

    const updatedMessages = [...(targetConv.messages || []), userMsg];
    onUpdateConversation(targetConv.id, {
      messages: updatedMessages,
      title:
        targetConv.messages.length === 0
          ? trimmed.slice(0, 42) + (trimmed.length > 42 ? '…' : '')
          : targetConv.title,
      updatedAt: new Date().toISOString(),
    });

    setLoading(true);
    try {
      const result = await askTutor({
        messages: updatedMessages,
        context: {
          subject: extraContext.subject || targetConv.subject || subjectLabel,
          level: profile.level,
          topic: extraContext.topic,
          missedQuestion: extraContext.missedQuestion,
        },
      });

      setTutorMode(result.mode === 'live' ? 'live' : 'demo');

      const assistantMsg = {
        id: `msg-${Date.now()}-a`,
        role: 'assistant',
        content: result.reply,
        mode: result.mode,
        createdAt: new Date().toISOString(),
      };

      onUpdateConversation(targetConv.id, {
        messages: [...updatedMessages, assistantMsg],
        updatedAt: new Date().toISOString(),
      });
    } catch {
      setError('Could not reach the tutor right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const isSaved = (content) => savedItems.some((item) => item.content === content);

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-7rem)] lg:h-[calc(100vh-4rem)] flex flex-col lg:flex-row gap-5 animate-enter">
      {/* History Rail */}
      <aside className="lg:w-64 shrink-0 paper-panel rounded-2xl p-4 flex flex-col max-h-48 lg:max-h-full">
        <button
          type="button"
          onClick={() =>
            onCreateConversation({
              title: 'New conversation',
              subject: subjectLabel,
            })
          }
          className="btn-primary w-full py-2 text-xs mb-3"
        >
          <Plus className="w-4 h-4" />
          New chat
        </button>

        <div className="flex-1 overflow-y-auto space-y-1 pr-1">
          {conversations.length === 0 ? (
            <p className="text-xs text-ink-400 text-center py-4">
              Your saved tutor threads will appear here.
            </p>
          ) : (
            conversations.map((conv) => {
              const active = activeConv?.id === conv.id;
              return (
                <div
                  key={conv.id}
                  className={`group flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left transition-colors ${
                    active ? 'bg-paper-200 text-ink-950' : 'hover:bg-paper-100 text-ink-700'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectConversation(conv.id)}
                    className="flex items-center gap-2 min-w-0 flex-1 text-left"
                  >
                    <MessageSquare className="w-3.5 h-3.5 shrink-0 text-ink-500" />
                    <span className="text-xs font-medium truncate">{conv.title}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteConversation(conv.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded text-ink-400 hover:text-terracotta-600 transition-opacity"
                    aria-label="Delete conversation"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })
          )}
        </div>
      </aside>

      {/* Chat Workspace */}
      <section className="flex-1 paper-panel rounded-2xl flex flex-col min-h-0 overflow-hidden">
        {/* Top Bar */}
        <div className="px-5 py-3.5 border-b border-paper-200 flex flex-wrap items-center justify-between gap-3 bg-paper-50">
          <div className="flex items-center gap-3">
            <h1 className="font-serif text-lg font-semibold text-ink-950">AI Tutor</h1>
            <select
              aria-label="Tutor subject context"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="text-xs rounded-lg bg-paper-100 border border-paper-300 px-2.5 py-1.5 text-ink-900 focus:outline-none focus:border-terracotta-500"
            >
              {SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <span
            className={`badge-editorial border ${
              tutorMode === 'live'
                ? 'bg-sage-50 text-sage-700 border-sage-100'
                : 'bg-ochre-50 text-ochre-600 border-ochre-100'
            }`}
            title={
              tutorMode === 'live'
                ? 'Connected to live AI backend'
                : 'Running in local demonstration mode because no backend API key is configured'
            }
          >
            <Info className="w-3 h-3" />
            {tutorMode === 'live' ? 'Live AI connected' : 'Demo Mode'}
          </span>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-5">
          {!activeConv || activeConv.messages.length === 0 ? (
            <div className="max-w-xl mx-auto py-8 text-center space-y-6">
              <div className="w-11 h-11 rounded-xl bg-terracotta-50 text-terracotta-600 flex items-center justify-center mx-auto border border-terracotta-100">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-ink-950">
                  What would you like to understand better?
                </h2>
                <p className="text-sm text-ink-500 mt-2">
                  Ask for step-by-step walkthroughs, simpler analogies, or worked examples tailored to your level.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="p-3.5 rounded-xl bg-paper-100/80 border border-paper-300 text-xs text-ink-900 leading-relaxed hover:border-terracotta-400 hover:bg-terracotta-50/40 transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            activeConv.messages.map((msg) => {
              const isUser = msg.role === 'user';
              const saved = !isUser && isSaved(msg.content);
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] sm:max-w-[78%] rounded-2xl px-4 py-3.5 ${
                      isUser
                        ? 'bg-ink-950 text-paper-50 text-[15px] leading-relaxed'
                        : 'bg-paper-100 border border-paper-300 text-ink-900'
                    }`}
                  >
                    {isUser ? msg.content : <RichText text={msg.content} />}
                    {!isUser && (
                      <div className="mt-3 pt-2 border-t border-paper-200 flex items-center justify-between gap-3">
                        <span className="text-[11px] text-ink-400">
                          {msg.mode === 'live' ? 'AI Tutor' : 'Demonstration response'}
                        </span>
                        <button
                          type="button"
                          disabled={saved}
                          onClick={() =>
                            onSaveItem({
                              type: 'tutor-note',
                              subject: activeConv.subject || subjectLabel,
                              title: activeConv.title,
                              content: msg.content,
                            })
                          }
                          className="inline-flex items-center gap-1 text-xs font-medium text-ink-500 hover:text-terracotta-600 disabled:text-sage-600"
                        >
                          {saved ? (
                            <>
                              <BookmarkCheck className="w-3.5 h-3.5" />
                              Saved
                            </>
                          ) : (
                            <>
                              <Bookmark className="w-3.5 h-3.5" />
                              Save note
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl px-4 py-3 bg-paper-100 border border-paper-300 flex items-center gap-2 text-sm text-ink-500">
                <Loader2 className="w-4 h-4 animate-spin text-terracotta-500" />
                Thinking through your question…
              </div>
            </div>
          )}

          {error && <p className="text-sm text-terracotta-600 text-center">{error}</p>}
          <div ref={endRef} />
        </div>

        {/* Input Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="p-3.5 border-t border-paper-200 bg-paper-50 flex items-end gap-2.5"
        >
          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage(input);
              }
            }}
            placeholder="Ask a question, paste a problem, or request an example…"
            className="field-input resize-none py-2.5 min-h-[44px] max-h-32"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="btn-primary h-[44px] px-4 shrink-0"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </section>
    </div>
  );
}
