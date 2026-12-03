// Ported from MyUILibrary (InteractiveDialogueThread) onto kit tokens.
import * as React from "react";
import { useState, useRef, useEffect } from "react";
import { MoreVertical, Send } from "@/lib/icons";

export interface ChatMessage {
  id: string;
  sender: 'alice' | 'me';
  text: string;
  time: string;
}

export interface InteractiveDialogueThreadProps {
  partnerName?: string;
  partnerStatus?: string;
  initialMessages?: ChatMessage[];
  onSendMessage?: (text: string) => void;
  className?: string;
}

export const DEFAULT_ALICE_MESSAGES: ChatMessage[] = [
  { id: '1', sender: 'alice', text: 'Hey there! 👋', time: '09:00' },
  { id: '2', sender: 'me', text: 'Hi Alice! How are you?', time: '09:01' },
  {
    id: '3',
    sender: 'alice',
    text: "I'm good, thanks! Have you checked out hextaui.com?",
    time: '09:02',
  },
  { id: '4', sender: 'me', text: 'Not yet! What is it?', time: '09:03' },
  {
    id: '5',
    sender: 'alice',
    text: "It's a modern UI component library. Super easy to use!",
    time: '09:04',
  },
  {
    id: '6',
    sender: 'me',
    text: 'That sounds cool. Does it have ready-made blocks?',
    time: '09:05',
  },
  {
    id: '7',
    sender: 'alice',
    text: 'Yes! Tons of blocks and beautiful primitives. You can just copy and paste.',
    time: '09:06',
  },
  { id: '8', sender: 'me', text: 'Is it customizable?', time: '09:07' },
];

export const InteractiveDialogueThread: React.FC<InteractiveDialogueThreadProps> = ({
  partnerName = 'Alice',
  partnerStatus = 'online',
  initialMessages = DEFAULT_ALICE_MESSAGES,
  onSendMessage,
  className = '',
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'me',
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
    onSendMessage?.(inputText);
    setInputText('');

    // Simulate realistic Alice reply
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `alice-${Date.now()}`,
          sender: 'alice',
          text: 'Absolutely! Every single component is fully modular with clean Tailwind tokens and TypeScript props ✨',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 1200);
  };

  return (
    <div
      className={`w-full max-w-md mx-auto bg-surface rounded-3xl border border-line/80 shadow-xl overflow-hidden flex flex-col h-[560px] select-none ${className}`}
    >
      {/* 1. Header with Partner Status */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-line bg-surface/80 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-3">
          {/* Alice Purple Gradient Avatar (Görseldeki Degrade Küre) */}
          <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 via-indigo-400 to-indigo-200 shadow-sm flex items-center justify-center text-white text-xs font-bold">
            A
            {/* Green Online Dot */}
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-surface " />
          </div>

          <div>
            <h4 className="text-xs font-bold text-fg leading-none">
              {partnerName}
            </h4>
            <span className="text-[10px] text-fg-subtle flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {partnerStatus}
            </span>
          </div>
        </div>

        {/* Action Menu (⋮) */}
        <button
          type="button"
          className="p-1.5 rounded-lg text-fg-subtle hover:text-fg hover:bg-surface-muted transition-colors"
        >
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>

      {/* 2. Messages Thread Scroll Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 text-xs font-sans">
        {messages.map((msg) => {
          const isMe = msg.sender === 'me';

          return (
            <div
              key={msg.id}
              className={`flex items-end gap-2.5 ${isMe ? 'justify-end' : 'justify-start'}`}
            >
              {/* Alice Avatar (Left) */}
              {!isMe && (
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-purple-500 via-indigo-400 to-indigo-200 shrink-0 shadow-xs" />
              )}

              {/* Message Bubble + Time */}
              <div className={`flex flex-col space-y-1 max-w-[76%] ${isMe ? 'items-end' : 'items-start'}`}>
                <div
                  className={`px-4 py-2.5 rounded-2xl leading-relaxed ${
                    isMe
                      ? 'bg-inverse text-white rounded-br-xs shadow-xs'
                      : 'bg-canvas-subtle text-fg rounded-bl-xs'
                  }`}
                >
                  {msg.text}
                </div>

                <span className="text-[10px] text-fg-subtle px-1 font-mono">{msg.time}</span>
              </div>

              {/* Me Avatar (Right - Blue 3D Sphere) */}
              {isMe && (
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-500 to-blue-400 shrink-0 shadow-xs" />
              )}
            </div>
          );
        })}

        {/* Alice Typing Indicator */}
        {isTyping && (
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-purple-500 via-indigo-400 to-indigo-200 shrink-0" />
            <div className="bg-canvas-subtle px-3.5 py-2 rounded-2xl flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-fg-subtle animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-fg-subtle animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-fg-subtle animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 3. Live Message Composer Input */}
      <form
        onSubmit={handleSend}
        className="p-3 border-t border-line bg-surface shrink-0"
      >
        <div className="flex items-center gap-2 bg-canvas-subtle/80 rounded-2xl px-3 py-1.5 border border-line/50 ">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 bg-transparent border-none text-xs text-fg placeholder:text-fg-subtle focus:outline-none py-1.5"
          />

          <button
            type="submit"
            disabled={!inputText.trim()}
            className="p-1.5 rounded-xl bg-blue-600 disabled:opacity-40 disabled:hover:bg-blue-600 hover:bg-blue-700 text-white transition-colors cursor-pointer shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
};

