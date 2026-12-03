// Ported from MyUILibrary (NotificationSettingsGroup) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export interface NotificationSettingItem {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
}

export interface NotificationSettingsGroupProps {
  initialItems?: NotificationSettingItem[];
  onChange?: (items: NotificationSettingItem[]) => void;
  className?: string;
}

export const DEFAULT_NOTIFICATION_ITEMS: NotificationSettingItem[] = [
  {
    id: 'marketing',
    title: 'Marketing emails',
    description: 'Product updates, tips, and announcements.',
    enabled: true,
  },
  {
    id: 'security',
    title: 'Security alerts',
    description: 'Sign-in notifications and password changes.',
    enabled: true,
  },
  {
    id: 'digest',
    title: 'Weekly digest',
    description: 'A summary of your team activity every Monday.',
    enabled: false,
  },
];

export const NotificationSettingsGroup: React.FC<NotificationSettingsGroupProps> = ({
  initialItems = DEFAULT_NOTIFICATION_ITEMS,
  onChange,
  className = '',
}) => {
  const [items, setItems] = useState<NotificationSettingItem[]>(initialItems);

  const handleToggle = (id: string) => {
    const updated = items.map((item) =>
      item.id === id ? { ...item, enabled: !item.enabled } : item
    );
    setItems(updated);
    onChange?.(updated);
  };

  return (
    <div
      className={`w-full max-w-md mx-auto bg-surface rounded-2xl border border-line/80 shadow-sm overflow-hidden select-none divide-y divide-line ${className}`}
    >
      {items.map((item) => (
        <div
          key={item.id}
          onClick={() => handleToggle(item.id)}
          className="p-5 flex items-center justify-between gap-4 hover:bg-surface-muted/60 transition-colors cursor-pointer group"
        >
          {/* Left Text */}
          <div className="space-y-0.5">
            <h4 className="text-xs sm:text-sm font-semibold text-fg group-hover:text-fg transition-colors">
              {item.title}
            </h4>
            <p className="text-[11px] sm:text-xs text-fg-muted leading-normal font-sans">
              {item.description}
            </p>
          </div>

          {/* Right Black Pill Switch (Görseldeki Koyu Hap Anahtar) */}
          <div
            className={`relative w-11 h-6 rounded-full transition-colors duration-200 ease-in-out p-0.5 shrink-0 ${
              item.enabled
                ? 'bg-fg '
                : 'bg-line '
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full transition-transform duration-200 ease-in-out shadow-xs ${
                item.enabled
                  ? 'translate-x-5 bg-surface '
                  : 'translate-x-0 bg-surface'
              }`}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

