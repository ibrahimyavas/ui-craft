// Ported from MyUILibrary (EmptyMeetingsStateCard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Calendar, BookOpen,   CheckCircle2 } from "@/lib/icons";

export interface EmptyMeetingsStateCardProps {
  title?: string;
  description?: string;
  createButtonText?: string;
  docsButtonText?: string;
  onCreateMeeting?: () => void;
  onViewDocs?: () => void;
  className?: string;
}

export const EmptyMeetingsStateCard: React.FC<EmptyMeetingsStateCardProps> = ({
  title = 'No upcoming meetings',
  description = 'Create a meeting to get started.',
  createButtonText = 'Create meeting',
  docsButtonText = 'View docs',
  onCreateMeeting,
  onViewDocs,
  className = '',
}) => {
  const [meetingCreated, setMeetingCreated] = useState(false);

  const handleCreate = () => {
    setMeetingCreated(true);
    if (onCreateMeeting) onCreateMeeting();
    setTimeout(() => setMeetingCreated(false), 3000);
  };

  return (
    <div
      className={`w-full max-w-sm mx-auto flex flex-col items-center justify-center p-8 bg-surface rounded-3xl border border-line/90 shadow-xs text-center font-sans select-none transition-all duration-200 ${className}`}
    >
      {/* 1. Subtle Icon Badge matching user screenshot */}
      <div className="w-10 h-10 rounded-2xl bg-canvas-subtle/80 border border-line/60 flex items-center justify-center text-fg-body mb-4 shadow-xs">
        <Calendar className="w-5 h-5 stroke-[1.75]" />
      </div>

      {/* 2. Title & Description */}
      <h3 className="text-sm font-bold text-fg tracking-tight mb-1">
        {title}
      </h3>
      <p className="text-xs text-fg-subtle max-w-[220px] mb-6 leading-relaxed">
        {description}
      </p>

      {/* 3. Action Buttons matching user screenshot */}
      <div className="flex items-center gap-2.5">
        {/* Primary Solid Black Button: Create meeting */}
        <button
          type="button"
          onClick={handleCreate}
          className="px-4 py-2 rounded-xl bg-fg text-canvas text-xs font-semibold hover:bg-fg/85 active:scale-95 transition-all shadow-xs cursor-pointer flex items-center gap-1.5"
        >
          {meetingCreated ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" />
              Oluşturuldu!
            </>
          ) : (
            createButtonText
          )}
        </button>

        {/* Secondary Outline Button with Doc Icon: View docs */}
        <button
          type="button"
          onClick={onViewDocs}
          className="px-3.5 py-2 rounded-xl bg-surface border border-line text-fg text-xs font-medium hover:bg-surface-muted active:scale-95 transition-all shadow-xs cursor-pointer flex items-center gap-1.5"
        >
          <BookOpen className="w-3.5 h-3.5 text-fg-muted " />
          <span>{docsButtonText}</span>
        </button>
      </div>
    </div>
  );
};

