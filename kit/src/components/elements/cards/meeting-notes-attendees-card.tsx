// Ported from MyUILibrary (MeetingNotesAttendeesCard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {  Plus,  Check } from "@/lib/icons";

export interface AttendeeMember {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
}

export interface MeetingNotesAttendeesCardProps {
  title?: string;
  attendees?: AttendeeMember[];
  onInvite?: () => void;
  className?: string;
}

export const DEFAULT_ATTENDEES: AttendeeMember[] = [
  {
    id: '1',
    name: 'Dean Ambrose',
    role: 'UX Designer',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
  },
  {
    id: '2',
    name: 'Jimmy Anderson',
    role: 'UI Designer',
    avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80',
  },
  {
    id: '3',
    name: 'Anita John',
    role: 'Branding',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80',
  },
];

export const MeetingNotesAttendeesCard: React.FC<MeetingNotesAttendeesCardProps> = ({
  title = 'Meeting Notes',
  attendees = DEFAULT_ATTENDEES,
  onInvite,
  className = '',
}) => {
  const [invitedNotice, setInvitedNotice] = useState(false);

  const handleInvite = () => {
    setInvitedNotice(true);
    onInvite?.();
    setTimeout(() => setInvitedNotice(false), 2500);
  };

  return (
    <div
      className={`w-full max-w-sm mx-auto bg-[#181A20] text-white p-6 rounded-3xl border border-slate-800/80 shadow-2xl select-none ${className}`}
    >
      {/* Title */}
      <h3 className="text-base font-bold text-white mb-5 tracking-tight">{title}</h3>

      {/* 2-Column Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Invite Member Action */}
        <button
          type="button"
          onClick={handleInvite}
          className="flex items-center gap-2.5 p-2 rounded-2xl hover:bg-surface/5 transition-colors cursor-pointer group text-left"
        >
          <div className="w-8 h-8 rounded-full border-2 border-dashed border-fg-subtle group-hover:border-surface flex items-center justify-center transition-colors">
            <Plus className="w-4 h-4 text-fg-subtle group-hover:text-white" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-200 group-hover:text-white block">
              Invite Member
            </span>
          </div>
        </button>

        {/* Attendee 2 (Jimmy Anderson) */}
        {attendees[1] && (
          <div className="flex items-center gap-2.5 p-2">
            <img
              src={attendees[1].avatarUrl}
              alt={attendees[1].name}
              className="w-8 h-8 rounded-full object-cover border border-slate-700 shrink-0"
            />
            <div className="leading-tight">
              <span className="text-xs font-bold text-white block">{attendees[1].name}</span>
              <span className="text-[10px] text-fg-subtle block">{attendees[1].role}</span>
            </div>
          </div>
        )}

        {/* Attendee 1 (Dean Ambrose) */}
        {attendees[0] && (
          <div className="flex items-center gap-2.5 p-2">
            <img
              src={attendees[0].avatarUrl}
              alt={attendees[0].name}
              className="w-8 h-8 rounded-full object-cover border border-slate-700 shrink-0"
            />
            <div className="leading-tight">
              <span className="text-xs font-bold text-white block">{attendees[0].name}</span>
              <span className="text-[10px] text-fg-subtle block">{attendees[0].role}</span>
            </div>
          </div>
        )}

        {/* Attendee 3 (Anita John) */}
        {attendees[2] && (
          <div className="flex items-center gap-2.5 p-2">
            <img
              src={attendees[2].avatarUrl}
              alt={attendees[2].name}
              className="w-8 h-8 rounded-full object-cover border border-slate-700 shrink-0"
            />
            <div className="leading-tight">
              <span className="text-xs font-bold text-white block">{attendees[2].name}</span>
              <span className="text-[10px] text-fg-subtle block">{attendees[2].role}</span>
            </div>
          </div>
        )}
      </div>

      {invitedNotice && (
        <div className="mt-3 text-center text-xs text-emerald-400 flex items-center justify-center gap-1">
          <Check className="w-3.5 h-3.5" />
          <span>Davet bağlantısı kopyalandı!</span>
        </div>
      )}
    </div>
  );
};

