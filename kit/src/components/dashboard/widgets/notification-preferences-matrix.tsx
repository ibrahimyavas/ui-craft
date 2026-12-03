// Ported from MyUILibrary (NotificationPreferencesMatrix) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Bell, Mail, Smartphone } from "@/lib/icons";

export interface NotificationChannelDelivery {
  inApp: boolean;
  email: boolean;
  push: boolean;
}

export interface NotificationEventRow {
  id: string;
  title: string;
  description: string;
  channels: NotificationChannelDelivery;
}

export interface NotificationCategorySection {
  id: string;
  categoryName: string;
  events: NotificationEventRow[];
}

export interface NotificationPreferencesMatrixProps {
  title?: string;
  workspaceName?: string;
  initialCategories?: NotificationCategorySection[];
  onSave?: (categories: NotificationCategorySection[]) => void;
  onReset?: () => void;
  className?: string;
}

export const DEFAULT_NOTIFICATION_CATEGORIES: NotificationCategorySection[] = [
  {
    id: 'collaboration',
    categoryName: 'Collaboration',
    events: [
      {
        id: 'mentions-replies',
        title: 'Mentions and replies',
        description: 'Someone names you in a comment or thread.',
        channels: { inApp: true, email: true, push: true },
      },
      {
        id: 'assigned-to-you',
        title: 'Assigned to you',
        description: 'A task, review or ticket lands in your queue.',
        channels: { inApp: true, email: true, push: false },
      },
      {
        id: 'shared-with-you',
        title: 'Shared with you',
        description: 'A board, document or dashboard is shared.',
        channels: { inApp: true, email: false, push: false },
      },
    ],
  },
  {
    id: 'account',
    categoryName: 'Account',
    events: [
      {
        id: 'invoices-receipts',
        title: 'Invoices and receipts',
        description: 'Monthly statements for Cedar Labs.',
        channels: { inApp: false, email: true, push: false },
      },
      {
        id: 'seat-changes',
        title: 'Seat changes',
        description: 'A member joins, leaves or changes role.',
        channels: { inApp: true, email: true, push: false },
      },
    ],
  },
  {
    id: 'security',
    categoryName: 'Security',
    events: [
      {
        id: 'new-sign-in',
        title: 'New sign-in',
        description: 'A session is started from an untrusted device or new IP.',
        channels: { inApp: true, email: true, push: true },
      },
    ],
  },
];

export const NotificationPreferencesMatrix: React.FC<NotificationPreferencesMatrixProps> = ({
  title = 'Notification preferences',
  workspaceName = 'this workspace',
  initialCategories = DEFAULT_NOTIFICATION_CATEGORIES,
  onSave,
  onReset,
  className = '',
}) => {
  const [categories, setCategories] = useState<NotificationCategorySection[]>(initialCategories);
  const [hasChanges, setHasChanges] = useState(false);

  // Calculate enabled count vs total possible deliveries
  let enabledCount = 0;
  let totalDeliveries = 0;

  categories.forEach((cat) => {
    cat.events.forEach((ev) => {
      totalDeliveries += 3;
      if (ev.channels.inApp) enabledCount += 1;
      if (ev.channels.email) enabledCount += 1;
      if (ev.channels.push) enabledCount += 1;
    });
  });

  const toggleChannel = (catId: string, eventId: string, channel: 'inApp' | 'email' | 'push') => {
    setCategories((prev) =>
      prev.map((cat) => {
        if (cat.id !== catId) return cat;
        return {
          ...cat,
          events: cat.events.map((ev) => {
            if (ev.id !== eventId) return ev;
            return {
              ...ev,
              channels: {
                ...ev.channels,
                [channel]: !ev.channels[channel],
              },
            };
          }),
        };
      })
    );
    setHasChanges(true);
  };

  const handleReset = () => {
    setCategories(initialCategories);
    setHasChanges(false);
    onReset?.();
  };

  const handleSave = () => {
    onSave?.(categories);
    setHasChanges(false);
  };

  return (
    <div
      className={`w-full max-w-5xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl space-y-6 ${className}`}
    >
      {/* ================= TOP HEADER ================= */}
      <div className="text-left space-y-1 pb-4 border-b border-surface/5">
        <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
          {title}
        </h2>
        <p className="text-xs text-fg-subtle">
          {enabledCount} of {totalDeliveries} deliveries enabled for {workspaceName}.
        </p>
      </div>

      {/* ================= MATRIX TABLE ================= */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-surface/5 text-fg-muted font-mono text-[11px]">
              <th className="py-2.5 px-3 font-medium">EVENT</th>
              <th className="py-2.5 px-6 font-medium text-center w-24">
                <span className="inline-flex items-center gap-1">
                  <Bell className="w-3.5 h-3.5" /> IN-APP
                </span>
              </th>
              <th className="py-2.5 px-6 font-medium text-center w-24">
                <span className="inline-flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5" /> EMAIL
                </span>
              </th>
              <th className="py-2.5 px-6 font-medium text-center w-24">
                <span className="inline-flex items-center gap-1">
                  <Smartphone className="w-3.5 h-3.5" /> PUSH
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <React.Fragment key={cat.id}>
                {/* Category Header Row with All/None Status */}
                <tr className="border-b border-surface/5 bg-[#12141C]/50">
                  <td className="py-3 px-3 font-semibold text-white text-xs">
                    {cat.categoryName}
                  </td>
                  <td className="py-3 px-6 text-center font-mono text-[11px] text-fg-subtle">
                    {cat.events.every((e) => e.channels.inApp)
                      ? 'All'
                      : cat.events.every((e) => !e.channels.inApp)
                      ? 'None'
                      : 'Custom'}
                  </td>
                  <td className="py-3 px-6 text-center font-mono text-[11px] text-fg-subtle">
                    {cat.events.every((e) => e.channels.email)
                      ? 'All'
                      : cat.events.every((e) => !e.channels.email)
                      ? 'None'
                      : 'Custom'}
                  </td>
                  <td className="py-3 px-6 text-center font-mono text-[11px] text-fg-subtle">
                    {cat.events.every((e) => e.channels.push)
                      ? 'All'
                      : cat.events.every((e) => !e.channels.push)
                      ? 'None'
                      : 'Custom'}
                  </td>
                </tr>

                {/* Event Rows */}
                {cat.events.map((ev) => (
                  <tr
                    key={ev.id}
                    className="border-b border-surface/[0.03] hover:bg-surface/[0.02] transition-colors"
                  >
                    {/* Event Title & Subtext */}
                    <td className="py-3 px-3">
                      <div className="flex flex-col space-y-0.5">
                        <span className="font-semibold text-white text-xs">
                          {ev.title}
                        </span>
                        <span className="text-[11px] text-fg-subtle">
                          {ev.description}
                        </span>
                      </div>
                    </td>

                    {/* IN-APP Toggle */}
                    <td className="py-3 px-6 text-center">
                      <button
                        type="button"
                        onClick={() => toggleChannel(cat.id, ev.id, 'inApp')}
                        className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                          ev.channels.inApp ? 'bg-surface' : 'bg-inverse'
                        }`}
                      >
                        <span
                          className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-black shadow-md ring-0 transition duration-200 ease-in-out ${
                            ev.channels.inApp ? 'translate-x-4' : 'translate-x-0 bg-fg-subtle'
                          }`}
                        />
                      </button>
                    </td>

                    {/* EMAIL Toggle */}
                    <td className="py-3 px-6 text-center">
                      <button
                        type="button"
                        onClick={() => toggleChannel(cat.id, ev.id, 'email')}
                        className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                          ev.channels.email ? 'bg-surface' : 'bg-inverse'
                        }`}
                      >
                        <span
                          className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-black shadow-md ring-0 transition duration-200 ease-in-out ${
                            ev.channels.email ? 'translate-x-4' : 'translate-x-0 bg-fg-subtle'
                          }`}
                        />
                      </button>
                    </td>

                    {/* PUSH Toggle */}
                    <td className="py-3 px-6 text-center">
                      <button
                        type="button"
                        onClick={() => toggleChannel(cat.id, ev.id, 'push')}
                        className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                          ev.channels.push ? 'bg-surface' : 'bg-inverse'
                        }`}
                      >
                        <span
                          className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-black shadow-md ring-0 transition duration-200 ease-in-out ${
                            ev.channels.push ? 'translate-x-4' : 'translate-x-0 bg-fg-subtle'
                          }`}
                        />
                      </button>
                    </td>
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= BOTTOM STICKY/ACTION BAR ================= */}
      <div className="flex items-center justify-between pt-4 border-t border-surface/5">
        <span className="text-xs text-fg-subtle font-mono">
          {hasChanges ? '● Unsaved changes in preferences' : 'All changes saved'}
        </span>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-1.5 rounded-xl text-fg-subtle hover:text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 rounded-xl bg-surface hover:bg-line text-fg text-xs font-bold transition-all cursor-pointer shadow-md shadow-white/5 active:scale-95"
          >
            Save preferences
          </button>
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const NotificationPreferencesGrid = NotificationPreferencesMatrix;
export const WorkspaceNotificationMatrix = NotificationPreferencesMatrix;
export const NotificationDeliveryMatrixTable = NotificationPreferencesMatrix;

