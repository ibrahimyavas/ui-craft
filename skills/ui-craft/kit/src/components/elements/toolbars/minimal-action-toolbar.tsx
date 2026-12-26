// Ported from MyUILibrary (MinimalActionToolbar) onto kit tokens.
import * as React from "react";
import { Bell, FileText, Send } from "@/lib/icons";

export interface ActionToolbarItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

export interface MinimalActionToolbarProps {
  items?: ActionToolbarItem[];
  className?: string;
}

export const DEFAULT_ACTION_ITEMS: ActionToolbarItem[] = [
  {
    id: 'notification',
    label: 'Notification',
    icon: <Bell className="w-3.5 h-3.5 text-fg-muted" />,
  },
  {
    id: 'docs',
    label: 'Docs',
    icon: <FileText className="w-3.5 h-3.5 text-fg-muted" />,
  },
  {
    id: 'explore',
    label: 'Explore more',
    icon: <Send className="w-3.5 h-3.5 text-fg-muted -rotate-45" />,
  },
];

export const MinimalActionToolbar: React.FC<MinimalActionToolbarProps> = ({
  items = DEFAULT_ACTION_ITEMS,
  className = '',
}) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={item.onClick}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium text-fg bg-surface border border-line hover:bg-surface-muted transition-all duration-150 shadow-2xs hover:shadow-xs cursor-pointer active:scale-97"
        >
          {item.icon}
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );
};

