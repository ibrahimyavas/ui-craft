// Ported from MyUILibrary (InlineToggleNotification) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export interface InlineToggleNotificationProps {
  label?: string;
  defaultChecked?: boolean;
  checked?: boolean;
  colorTheme?: 'blue' | 'emerald' | 'purple' | 'amber' | 'black';
  onChange?: (checked: boolean) => void;
  className?: string;
}

export const InlineToggleNotification: React.FC<InlineToggleNotificationProps> = ({
  label = 'Enable notifications',
  defaultChecked = true,
  checked: controlledChecked,
  colorTheme = 'blue',
  onChange,
  className = '',
}) => {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);

  const isChecked = controlledChecked !== undefined ? controlledChecked : internalChecked;

  const handleToggle = () => {
    const next = !isChecked;
    if (controlledChecked === undefined) {
      setInternalChecked(next);
    }
    onChange?.(next);
  };

  const themeColors = {
    blue: 'bg-blue-600',
    emerald: 'bg-emerald-600',
    purple: 'bg-purple-600',
    amber: 'bg-amber-500',
    black: 'bg-fg ',
  };

  const activeBg = themeColors[colorTheme] || themeColors.blue;

  return (
    <div
      onClick={handleToggle}
      className={`inline-flex items-center gap-3.5 select-none cursor-pointer group py-2 ${className}`}
    >
      {/* 1. Pill Toggle Switch (Görseldeki Mavi Hap Anahtar) */}
      <div
        className={`relative w-11 h-6 rounded-full transition-colors duration-200 ease-in-out p-0.5 ${
          isChecked ? activeBg : 'bg-line '
        }`}
      >
        {/* White Sliding Knob */}
        <div
          className={`w-5 h-5 rounded-full bg-surface transition-transform duration-200 ease-in-out shadow-sm ${
            isChecked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </div>

      {/* 2. Text Label: "Enable notifications" */}
      <span className="font-sans text-xs sm:text-sm font-normal text-fg group-hover:text-fg transition-colors">
        {label}
      </span>
    </div>
  );
};

