// Ported from MyUILibrary (ChannelTeamDiscussionThread) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Users, Download, FileText, Plus, Smile, Send } from "@/lib/icons";

export interface ChannelReaction {
  emoji: string;
  count: number;
  hasReacted?: boolean;
}

export interface ChannelMessageItem {
  id: string;
  authorInitials: string;
  authorName: string;
  time: string;
  text: string;
  reactions: ChannelReaction[];
  attachment?: {
    type: 'pdf' | 'image';
    fileName: string;
    details: string;
  };
}

export interface ChannelTeamDiscussionThreadProps {
  channelName?: string;
  memberSummary?: string;
  initialMessages?: ChannelMessageItem[];
  className?: string;
}

export const DEFAULT_CHANNEL_MESSAGES: ChannelMessageItem[] = [
  {
    id: 'cm-1',
    authorInitials: 'TL',
    authorName: 'Tomas Lindqvist',
    time: '09:58',
    text: 'Much calmer. One thing: the skip link reads as a primary action at 375px because it is the only thing on that row.',
    reactions: [
      { emoji: '💯', count: 3, hasReacted: true },
    ],
  },
  {
    id: 'cm-2',
    authorInitials: 'NO',
    authorName: 'Naomi Okafor',
    time: '10:12',
    text: 'Attaching the copy deck so nobody has to guess the microcopy this round.',
    reactions: [
      { emoji: '🙏', count: 4, hasReacted: false },
    ],
    attachment: {
      type: 'pdf',
      fileName: 'onboarding-copy-deck.pdf',
      details: 'PDF · 640 KB · 12 pages',
    },
  },
];

export const ChannelTeamDiscussionThread: React.FC<ChannelTeamDiscussionThreadProps> = ({
  channelName = 'Onboarding redesign',
  memberSummary = '9 members · 3 online',
  initialMessages = DEFAULT_CHANNEL_MESSAGES,
  className = '',
}) => {
  const [messages, setMessages] = useState<ChannelMessageItem[]>(initialMessages);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim()) return;

    const newMsg: ChannelMessageItem = {
      id: `cm-${Date.now()}`,
      authorInitials: 'YO',
      authorName: 'You',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
      text: inputMessage.trim(),
      reactions: [],
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputMessage('');
  };

  const handleToggleReaction = (messageId: string, emojiIndex: number) => {
    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id !== messageId) return msg;
        const reactions = [...msg.reactions];
        const r = reactions[emojiIndex];
        if (r) {
          const hasReacted = !r.hasReacted;
          reactions[emojiIndex] = {
            ...r,
            count: hasReacted ? r.count + 1 : r.count - 1,
            hasReacted,
          };
        }
        return { ...msg, reactions };
      })
    );
  };

  return (
    <div
      className={`w-full max-w-4xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 overflow-hidden shadow-2xl select-none flex flex-col h-[640px] ${className}`}
    >
      {/* ================= TOP CHANNEL HEADER ================= */}
      <div className="p-4 sm:px-6 border-b border-surface/5 flex items-center justify-between bg-[#0A0B10]">
        <div className="text-left space-y-0.5">
          <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
            {channelName}
          </h3>
          <p className="text-xs text-fg-subtle font-mono">
            {memberSummary}
          </p>
        </div>

        {/* Member Avatars Stack & Button */}
        <div className="flex items-center gap-3">
          <div className="flex items-center -space-x-1.5">
            {['PR', 'TL', 'NC'].map((m) => (
              <div
                key={m}
                className="w-6 h-6 rounded-full bg-[#181B26] border border-black text-[10px] font-mono font-bold flex items-center justify-center text-fg-subtle"
              >
                {m}
              </div>
            ))}
            <div className="w-6 h-6 rounded-full bg-[#12141C] border border-black text-[9px] font-mono font-bold flex items-center justify-center text-fg-subtle">
              +6
            </div>
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-surface/10 hover:border-surface/20 bg-[#12141C] text-xs font-semibold text-fg-subtle hover:text-white transition-all cursor-pointer"
          >
            <Users className="w-3.5 h-3.5" />
            <span>Members</span>
          </button>
        </div>
      </div>

      {/* ================= MAIN THREAD MESSAGES AREA ================= */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6 text-left">
        {/* Pinned Attachment Card */}
        <div className="rounded-2xl border border-surface/5 bg-[#0E1016] overflow-hidden">
          <div className="w-full h-36 sm:h-44 bg-[#141620] flex items-center justify-center text-fg-body">
            <span className="text-xs font-mono">Canvas Preview 2400×1350</span>
          </div>
          <div className="p-3 bg-[#0E1016] border-t border-surface/5 flex items-center justify-between text-xs">
            <div className="space-y-0.5">
              <div className="font-semibold text-white">onboarding-pass-2.png</div>
              <div className="text-[11px] text-fg-subtle font-mono">
                PNG · 1.8 MB · 2400×1350
              </div>
            </div>
            <button
              type="button"
              className="p-2 text-fg-subtle hover:text-white cursor-pointer"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="text-xs font-semibold text-fg-subtle pl-1">
          6 replies
        </div>

        {/* Message Items */}
        {messages.map((msg) => (
          <div key={msg.id} className="flex items-start gap-3 group">
            {/* Avatar */}
            <div className="w-8 h-8 rounded-full bg-[#181B26] border border-surface/5 flex items-center justify-center font-mono font-bold text-xs text-fg-subtle shrink-0 mt-0.5">
              {msg.authorInitials}
            </div>

            {/* Message Body */}
            <div className="space-y-2 flex-1 min-w-0">
              <div className="flex items-baseline gap-2">
                <span className="font-semibold text-white text-xs">
                  {msg.authorName}
                </span>
                <span className="text-[10px] font-mono text-fg-muted">
                  {msg.time}
                </span>
              </div>

              <p className="text-xs text-fg-subtle leading-relaxed">
                {msg.text}
              </p>

              {/* File Attachment Card */}
              {msg.attachment && (
                <div className="max-w-md p-3 rounded-2xl bg-[#0E1016] border border-surface/5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#181B26] border border-surface/5 flex items-center justify-center text-fg-subtle">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <div className="font-semibold text-white text-xs">
                        {msg.attachment.fileName}
                      </div>
                      <div className="text-[11px] text-fg-subtle font-mono">
                        {msg.attachment.details}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="p-1.5 text-fg-subtle hover:text-white cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Reactions Bar */}
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                {msg.reactions.map((r, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleToggleReaction(msg.id, i)}
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                      r.hasReacted
                        ? 'bg-[#181B26] border-surface/20 text-white'
                        : 'bg-[#10121A] border-surface/5 text-fg-subtle hover:text-white'
                    }`}
                  >
                    <span>{r.emoji}</span>
                    <span>{r.count}</span>
                  </button>
                ))}
                <button
                  type="button"
                  className="w-6 h-6 rounded-lg bg-[#10121A] border border-surface/5 flex items-center justify-center text-fg-muted hover:text-white transition-colors cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        <div className="text-[11px] text-fg-muted italic pl-11">
          Tomas Lindqvist is typing...
        </div>
      </div>

      {/* ================= BOTTOM INPUT BAR ================= */}
      <form
        onSubmit={handleSendMessage}
        className="p-3 border-t border-surface/5 bg-[#0A0B10] flex items-center gap-2"
      >
        <button
          type="button"
          className="p-2 text-fg-subtle hover:text-white transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>

        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder={`Message #${channelName.toLowerCase().replace(/\s+/g, '-')}`}
          className="flex-1 bg-transparent px-3 py-2 text-xs text-white placeholder-fg-subtle focus:outline-none"
        />

        <button
          type="button"
          className="p-2 text-fg-subtle hover:text-white transition-colors cursor-pointer"
        >
          <Smile className="w-4 h-4" />
        </button>

        <button
          type="submit"
          className="p-2 rounded-xl bg-surface hover:bg-line text-fg transition-all cursor-pointer shadow-xs active:scale-95"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};

// Convenient Export Aliases
export const SlackChannelDiscussionThread = ChannelTeamDiscussionThread;
export const DiscordChannelChatThread = ChannelTeamDiscussionThread;
export const TeamWorkspaceChannelView = ChannelTeamDiscussionThread;

