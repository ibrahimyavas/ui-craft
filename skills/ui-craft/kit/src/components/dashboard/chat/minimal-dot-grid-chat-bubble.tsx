// Ported from MyUILibrary (MinimalDotGridChatBubble) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export interface MinimalDotGridChatBubbleProps {
  userQuestion?: string;
  supportAnswer?: string;
  userAvatarUrl?: string;
  supportAvatarUrl?: string;
  className?: string;
}

export const MinimalDotGridChatBubble: React.FC<MinimalDotGridChatBubbleProps> = ({
  userQuestion = 'I have a question about the library.',
  supportAnswer = "Sure, I'd be happy to help!",
  userAvatarUrl = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
  supportAvatarUrl = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
  className = '',
}) => {
  const [question] = useState(userQuestion);
  const [answer] = useState(supportAnswer);

  return (
    <div
      className={`relative w-full max-w-xl mx-auto rounded-3xl p-8 sm:p-14 border border-line/80 bg-surface shadow-lg overflow-hidden select-none ${className}`}
      style={{
        backgroundImage: 'radial-gradient(circle, rgba(148, 163, 184, 0.3) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      <div className="relative z-10 flex flex-col space-y-6 max-w-md mx-auto">
        {/* 1. User Message (Sağ Üst - Koyu Balon & Avatar) */}
        <div className="flex items-center justify-end gap-3.5">
          {/* Black rounded bubble */}
          <div className="bg-[#18191E] text-white px-5 py-3 rounded-2xl rounded-tr-xs shadow-md">
            <p className="text-xs sm:text-sm font-sans font-normal leading-relaxed">
              {question}
            </p>
          </div>

          {/* User Avatar */}
          <img
            src={userAvatarUrl}
            alt="User Avatar"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border border-slate-700/60 shrink-0 shadow-sm"
          />
        </div>

        {/* 2. Support / AI Response (Sol Alt - Açık Balon & Avatar) */}
        <div className="flex items-center justify-start gap-3.5">
          {/* Support Avatar */}
          <img
            src={supportAvatarUrl}
            alt="Support Avatar"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border border-line shrink-0 shadow-sm"
          />

          {/* Light rounded bubble */}
          <div className="bg-[#F3F4F6] text-fg px-5 py-3 rounded-2xl rounded-tl-xs shadow-xs border border-line/50 ">
            <p className="text-xs sm:text-sm font-sans font-normal leading-relaxed">
              {answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

