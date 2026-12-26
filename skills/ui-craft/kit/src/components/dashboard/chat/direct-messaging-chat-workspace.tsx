// Ported from MyUILibrary (DirectMessagingChatWorkspace) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Search, Phone, Video, Image as ImageIcon, Send, CheckCheck } from "@/lib/icons";

export interface ChatContact {
  id: string;
  initials: string;
  name: string;
  lastMessage: string;
  time: string;
  unreadCount?: number;
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'other';
  text: string;
  time: string;
}

export interface DirectMessagingChatWorkspaceProps {
  initialContacts?: ChatContact[];
  className?: string;
}

export const DEFAULT_CONTACTS: ChatContact[] = [
  {
    id: 'c-1',
    initials: 'SA',
    name: 'Sofia Alvarez',
    lastMessage: 'Sent the revised copy deck',
    time: '09:41',
    unreadCount: 2,
  },
  {
    id: 'c-2',
    initials: 'MB',
    name: 'Marcus Bell',
    lastMessage: "Works for me, let's ship it",
    time: '09:12',
  },
  {
    id: 'c-3',
    initials: 'PN',
    name: 'Priya Nandakumar',
    lastMessage: 'Photo',
    time: 'Yesterday',
  },
  {
    id: 'c-4',
    initials: 'WC',
    name: 'Wei Chen',
    lastMessage: "I'll pick this up Monday",
    time: 'Yesterday',
  },
  {
    id: 'c-5',
    initials: 'TG',
    name: 'Tomás Guerrero',
    lastMessage: 'Thanks for the review',
    time: 'Tue',
  },
];

export const DEFAULT_MESSAGES: Record<string, ChatMessage[]> = {
  'c-1': [
    {
      id: 'm-1',
      sender: 'other',
      text: 'Morning. The revised copy deck is in the shared folder, second tab has the shorter variants.',
      time: '09:28',
    },
    {
      id: 'm-2',
      sender: 'me',
      text: 'Got it. The shorter headline reads much better on mobile.',
      time: '09:31',
    },
    {
      id: 'm-3',
      sender: 'me',
      text: 'One ask: can the subhead drop the second clause? It wraps to three lines at 375.',
      time: '09:31',
    },
    {
      id: 'm-4',
      sender: 'other',
      text: 'Easy. I will trim it and re-export both light and dark.',
      time: '09:38',
    },
    {
      id: 'm-5',
      sender: 'other',
      text: 'Anything else before I lock the file?',
      time: '09:41',
    },
  ],
};

export const DirectMessagingChatWorkspace: React.FC<DirectMessagingChatWorkspaceProps> = ({
  initialContacts = DEFAULT_CONTACTS,
  className = '',
}) => {
  const [activeContactId, setActiveContactId] = useState<string>('c-1');
  const [messagesMap, setMessagesMap] = useState<Record<string, ChatMessage[]>>(DEFAULT_MESSAGES);
  const [inputMessage, setInputMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const activeContact =
    initialContacts.find((c) => c.id === activeContactId) || initialContacts[0];
  const currentMessages = messagesMap[activeContactId] || [];

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim()) return;

    const newMessage: ChatMessage = {
      id: `m-${Date.now()}`,
      sender: 'me',
      text: inputMessage.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
    };

    setMessagesMap((prev) => ({
      ...prev,
      [activeContactId]: [...(prev[activeContactId] || []), newMessage],
    }));
    setInputMessage('');
  };

  const filteredContacts = initialContacts.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className={`w-full max-w-5xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 overflow-hidden shadow-2xl select-none flex flex-col md:flex-row h-[620px] ${className}`}
    >
      {/* ================= LEFT CONVERSATION LIST ================= */}
      <div className="w-full md:w-80 border-r border-surface/5 flex flex-col bg-[#0A0B10] shrink-0">
        {/* Search Header */}
        <div className="p-4 border-b border-surface/5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-fg-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search messages"
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[#12141C] border border-surface/5 text-xs text-white placeholder-fg-subtle focus:outline-none focus:border-surface/20 transition-all"
            />
          </div>
        </div>

        {/* Contact List */}
        <div className="flex-1 overflow-y-auto divide-y divide-surface/[0.03]">
          {filteredContacts.map((contact) => {
            const isActive = contact.id === activeContactId;
            return (
              <button
                key={contact.id}
                type="button"
                onClick={() => setActiveContactId(contact.id)}
                className={`w-full p-3.5 flex items-center gap-3 text-left transition-colors cursor-pointer ${
                  isActive ? 'bg-[#141620]' : 'hover:bg-[#0E1017]'
                }`}
              >
                {/* Initials Avatar */}
                <div className="w-9 h-9 rounded-full bg-[#1C1F2B] border border-surface/10 flex items-center justify-center font-mono font-bold text-xs text-fg-subtle shrink-0">
                  {contact.initials}
                </div>

                {/* Contact Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <span className="font-semibold text-white text-xs truncate">
                      {contact.name}
                    </span>
                    <span className="text-[10px] font-mono text-fg-muted shrink-0">
                      {contact.time}
                    </span>
                  </div>
                  <p className="text-[11px] text-fg-subtle truncate">
                    {contact.lastMessage}
                  </p>
                </div>

                {/* Unread badge */}
                {contact.unreadCount && contact.unreadCount > 0 && (
                  <div className="w-4 h-4 rounded-full bg-surface text-fg font-bold text-[10px] flex items-center justify-center shrink-0">
                    {contact.unreadCount}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= RIGHT CHAT PANE ================= */}
      <div className="flex-1 flex flex-col bg-[#07080C] min-w-0">
        {/* Chat Header */}
        <div className="p-4 border-b border-surface/5 flex items-center justify-between bg-[#0A0B10]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#1C1F2B] border border-surface/10 flex items-center justify-center font-mono font-bold text-xs text-fg-subtle">
              {activeContact.initials}
            </div>
            <div className="text-left">
              <h4 className="text-xs font-semibold text-white tracking-tight">
                {activeContact.name}
              </h4>
              <div className="flex items-center gap-1.5 text-[11px] text-fg-subtle">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Active now</span>
              </div>
            </div>
          </div>

          {/* Action icons (Phone, Video) */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="p-2 rounded-xl text-fg-subtle hover:text-white hover:bg-[#141620] transition-colors cursor-pointer"
            >
              <Phone className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="p-2 rounded-xl text-fg-subtle hover:text-white hover:bg-[#141620] transition-colors cursor-pointer"
            >
              <Video className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages Scroll Area */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 text-xs">
          {/* Date separator */}
          <div className="flex justify-center">
            <span className="text-[11px] font-mono text-fg-muted px-3 py-1 rounded-full bg-[#10121A] border border-surface/5">
              Today
            </span>
          </div>

          {/* Messages */}
          {currentMessages.map((msg) => {
            const isMe = msg.sender === 'me';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[78%] sm:max-w-[70%] p-3.5 rounded-2xl text-left leading-relaxed text-xs shadow-sm ${
                    isMe
                      ? 'bg-surface text-fg font-medium rounded-tr-xs'
                      : 'bg-[#141722] text-slate-200 border border-surface/5 rounded-tl-xs'
                  }`}
                >
                  <p>{msg.text}</p>
                </div>
                <div className="flex items-center gap-1 mt-1 text-[10px] font-mono text-fg-muted px-1">
                  <span>{msg.time}</span>
                  {isMe && <CheckCheck className="w-3 h-3 text-sky-400" />}
                </div>
              </div>
            );
          })}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={handleSendMessage}
          className="p-3 border-t border-surface/5 bg-[#0A0B10] flex items-center gap-2"
        >
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Write a message"
            className="flex-1 bg-transparent px-3 py-2 text-xs text-white placeholder-fg-subtle focus:outline-none"
          />

          <button
            type="button"
            className="p-2 text-fg-subtle hover:text-white transition-colors cursor-pointer"
          >
            <ImageIcon className="w-4 h-4" />
          </button>

          <button
            type="submit"
            className="p-2 rounded-xl bg-surface hover:bg-line text-fg transition-all cursor-pointer shadow-xs active:scale-95"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const DirectMessagingAppLayout = DirectMessagingChatWorkspace;
export const SlackDirectMessagesPane = DirectMessagingChatWorkspace;
export const MinimalMessengerWorkspace = DirectMessagingChatWorkspace;

