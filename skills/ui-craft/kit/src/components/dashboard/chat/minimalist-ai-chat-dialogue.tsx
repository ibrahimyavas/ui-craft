// Ported from MyUILibrary (MinimalistAiChatDialogue) onto kit tokens.
import * as React from "react";
import { useState, useRef, useEffect } from "react";
import {
  Send,
  Copy,
  Check,
  RotateCcw,
  Triangle } from "@/lib/icons";

export interface ChatDialogueMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp?: string;
}

export interface MinimalistAiChatDialogueProps {
  initialMessages?: ChatDialogueMessage[];
  aiName?: string;
  userName?: string;
  placeholder?: string;
  suggestedPrompts?: string[];
  onSendMessage?: (message: string) => void;
  showInput?: boolean;
  className?: string;
}

export const DEFAULT_DIALOGUE_MESSAGES: ChatDialogueMessage[] = [
  {
    id: 'msg-1',
    sender: 'user',
    text: 'Hello! Can you tell me what the current time is in Yieldry?',
    timestamp: '12:17 PM',
  },
  {
    id: 'msg-2',
    sender: 'ai',
    text: 'Of course! As of our conversation, the current time in Yieldry, Urenso is approximately 12:18 PM.',
    timestamp: '12:18 PM',
  },
];

export const MinimalistAiChatDialogue: React.FC<MinimalistAiChatDialogueProps> = ({
  initialMessages = DEFAULT_DIALOGUE_MESSAGES,
  aiName = 'Yieldry AI',
  userName: _userName = 'You',
  placeholder = 'Ask anything or follow up...',
  suggestedPrompts = [
    'What time is it in Yieldry?',
    'Summarize today’s key metrics',
    'Explain the design philosophy',
  ],
  onSendMessage,
  showInput = true,
  className = '',
}) => {
  const [messages, setMessages] = useState<ChatDialogueMessage[]>(initialMessages);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text) return;

    const userMsg: ChatDialogueMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    onSendMessage?.(text);

    // AI Auto-Reply Simulation
    setIsTyping(true);
    setTimeout(() => {
      let reply = 'Here is the requested information for your query.';
      if (text.toLowerCase().includes('time') || text.toLowerCase().includes('yieldry')) {
        reply = `Of course! As of our conversation, the current time in Yieldry, Urenso is approximately ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.`;
      } else if (text.toLowerCase().includes('metric') || text.toLowerCase().includes('today')) {
        reply = 'Today, active user sessions reached 14,820 with a 99.98% system reliability rate.';
      } else if (text.toLowerCase().includes('design') || text.toLowerCase().includes('philosophy')) {
        reply = '"Design should be easy to understand because simple ideas are quicker to grasp."';
      }

      const aiMsg: ChatDialogueMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1100);
  };

  const copyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const resetDialogue = () => {
    setMessages(DEFAULT_DIALOGUE_MESSAGES);
  };

  return (
    <div
      className={`w-full max-w-2xl mx-auto rounded-3xl overflow-hidden bg-[#0A0C10] border border-slate-800 shadow-2xl flex flex-col select-none ${className}`}
    >
      {/* Top Bar */}
      <div className="px-6 py-3.5 border-b border-slate-800/80 bg-[#0F1218] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-full bg-black border border-slate-700 flex items-center justify-center text-white shadow-xs">
            <Triangle className="w-3 h-3 fill-current stroke-none" />
          </div>
          <div>
            <span className="text-xs font-bold text-white tracking-tight">{aiName}</span>
            <div className="flex items-center gap-1 text-[10px] text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Live Dialogue</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={resetDialogue}
          className="p-1.5 rounded-lg text-fg-subtle hover:text-white hover:bg-inverse transition-colors cursor-pointer"
          title="Sohbeti Sıfırla"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* ========================================================================= */}
      {/* 1. THE EXACT VISUAL CHAT BUBBLES FROM SCREENSHOT */}
      {/* ========================================================================= */}
      <div className="p-6 sm:p-8 space-y-6 min-h-[300px] max-h-[480px] overflow-y-auto bg-[#0A0C10]">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';

          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 w-full animate-fade-in ${
                isUser ? 'justify-end' : 'justify-start'
              }`}
            >
              {/* AI Avatar (Left side: black circle with white upward triangle) */}
              {!isUser && (
                <div className="w-7 h-7 rounded-full bg-black border border-slate-700 flex items-center justify-center text-white shrink-0 mt-1 shadow-xs">
                  <Triangle className="w-3 h-3 fill-current stroke-none" />
                </div>
              )}

              {/* Message Bubble */}
              <div
                className={`relative group max-w-[85%] sm:max-w-md transition-all ${
                  isUser
                    ? 'bg-surface text-fg rounded-3xl py-3 px-5 font-sans text-xs sm:text-sm font-medium shadow-md'
                    : 'bg-[#181B22] text-slate-200 border border-slate-700/60 rounded-2xl py-3.5 px-5 text-xs sm:text-sm leading-relaxed shadow-lg'
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.text}</p>

                {/* Optional Hover Action: Copy */}
                <button
                  type="button"
                  onClick={() => copyMessage(msg.id, msg.text)}
                  className={`absolute -top-2 ${
                    isUser ? '-left-2' : '-right-2'
                  } opacity-0 group-hover:opacity-100 p-1 rounded-md bg-inverse text-fg-subtle hover:text-white transition-opacity shadow-xs cursor-pointer`}
                >
                  {copiedId === msg.id ? (
                    <Check className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                </button>
              </div>

              {/* User Avatar (Right side: colorful gradient circle) */}
              {isUser && (
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-purple-600 via-pink-500 to-cyan-400 flex items-center justify-center text-white shrink-0 mt-1 shadow-sm p-0.5">
                  <div className="w-full h-full rounded-full bg-inverse/30 flex items-center justify-center text-[10px] font-bold">
                    Y
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* AI Typing Indicator */}
        {isTyping && (
          <div className="flex items-start gap-3 justify-start animate-fade-in">
            <div className="w-7 h-7 rounded-full bg-black border border-slate-700 flex items-center justify-center text-white shrink-0 mt-1 shadow-xs">
              <Triangle className="w-3 h-3 fill-current stroke-none" />
            </div>
            <div className="bg-[#181B22] border border-slate-700/60 rounded-2xl py-3 px-4 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-fg-subtle animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-fg-subtle animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-fg-subtle animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Suggested Quick Prompt Chips */}
      {suggestedPrompts.length > 0 && (
        <div className="px-6 py-2 bg-[#0C0E14] border-t border-slate-800/60 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {suggestedPrompts.map((prompt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(prompt)}
              className="text-[11px] font-medium text-fg-subtle hover:text-white px-3 py-1 rounded-full bg-inverse/60 hover:bg-inverse-hover/80 transition-colors whitespace-nowrap cursor-pointer shrink-0 border border-slate-700/40"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Input Box */}
      {showInput && (
        <div className="p-4 bg-[#0F1218] border-t border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2 bg-[#161A22] border border-slate-700/80 rounded-2xl p-1.5 pl-4 focus-within:border-fg-subtle transition-colors"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={placeholder}
              className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder:text-fg-muted focus:outline-none"
            />

            <div className="flex items-center gap-1 text-fg-subtle">
              <button
                type="submit"
                disabled={!inputText.trim() || isTyping}
                className="p-2 rounded-xl bg-surface hover:bg-line text-fg font-bold transition-all disabled:opacity-30 cursor-pointer shadow-xs active:scale-95"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

