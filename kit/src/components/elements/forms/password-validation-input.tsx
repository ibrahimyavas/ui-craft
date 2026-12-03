// Ported from MyUILibrary (PasswordValidationInput) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Eye, EyeOff, Check, X } from "@/lib/icons";
import { useKitConfig } from "@/lib/kit-config";

export interface PasswordCriterion {
  id: string;
  label: string;
  validator: (val: string) => boolean;
}

export const DEFAULT_PASSWORD_CRITERIA: PasswordCriterion[] = [
  { id: 'length', label: '8+ characters', validator: (val) => val.length >= 8 },
  { id: 'number', label: 'Number', validator: (val) => /\d/.test(val) },
  { id: 'lowercase', label: 'Lowercase', validator: (val) => /[a-z]/.test(val) },
  { id: 'uppercase', label: 'Uppercase', validator: (val) => /[A-Z]/.test(val) },
  { id: 'special', label: 'Special (!@#$)', validator: (val) => /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(val) },
];

export interface PasswordValidationInputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (val: string) => void;
  criteria?: PasswordCriterion[];
  showStrengthMeter?: boolean;
  className?: string;
  showDotGrid?: boolean;
}

export const PasswordValidationInput: React.FC<PasswordValidationInputProps> = ({
  label = 'Label',
  placeholder = 'Enter your password',
  value: controlledValue,
  onChange,
  criteria = DEFAULT_PASSWORD_CRITERIA,
  showStrengthMeter = false,
  className = '',
  showDotGrid = false,
}) => {
  const [internalValue, setInternalValue] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { getBorderRadiusClass, contrastMode } = useKitConfig();

  const password = controlledValue !== undefined ? controlledValue : internalValue;
  const radiusClass = getBorderRadiusClass('input');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (controlledValue === undefined) {
      setInternalValue(val);
    }
    onChange?.(val);
  };

  const satisfiedCount = criteria.filter((c) => c.validator(password)).length;
  const isComplete = criteria.length > 0 && satisfiedCount === criteria.length;

  const content = (
    <div className={`w-full max-w-xs space-y-3 select-none ${className}`}>
      {/* Label */}
      {label && (
        <label className="block text-xs font-semibold text-fg ">
          {label}
        </label>
      )}

      {/* Input Field Container */}
      <div className="relative flex items-center">
        <input
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={handleInputChange}
          placeholder={placeholder}
          className={`w-full px-3.5 py-2.5 pr-10 text-xs font-medium bg-surface border transition-all ${radiusClass} ${
            contrastMode === 'high'
              ? 'border-2 border-fg text-fg '
              : 'border-line-strong/90 text-fg shadow-xs focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
          } placeholder:text-fg-subtle `}
        />

        {/* Show / Hide Toggle Button */}
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 p-1 rounded-md text-fg-subtle hover:text-fg-body transition-colors focus:outline-none"
          title={showPassword ? 'Şifreyi gizle' : 'Şifreyi göster'}
        >
          {showPassword ? (
            <EyeOff className="w-4 h-4" />
          ) : (
            <Eye className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Criteria Checklist */}
      <div className="space-y-1.5 pt-0.5">
        {criteria.map((criterion) => {
          const isSatisfied = criterion.validator(password);
          return (
            <div
              key={criterion.id}
              className={`flex items-center gap-2 text-xs transition-colors duration-200 ${
                isSatisfied
                  ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                  : 'text-fg-muted '
              }`}
            >
              {isSatisfied ? (
                <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 stroke-[2.5]" />
              ) : (
                <X className="w-3.5 h-3.5 text-fg-subtle shrink-0 stroke-[2]" />
              )}
              <span className="leading-tight">{criterion.label}</span>
            </div>
          );
        })}
      </div>

      {/* Optional Strength Meter */}
      {showStrengthMeter && password.length > 0 && (
        <div className="pt-2 border-t border-line space-y-1">
          <div className="flex items-center justify-between text-[10px] font-bold">
            <span className="text-fg-subtle">Şifre Gücü</span>
            <span className={isComplete ? 'text-emerald-500' : satisfiedCount >= 3 ? 'text-amber-500' : 'text-rose-500'}>
              {isComplete ? 'Güçlü' : satisfiedCount >= 3 ? 'Orta' : 'Zayıf'}
            </span>
          </div>
          <div className="h-1.5 w-full bg-canvas-subtle rounded-full overflow-hidden flex gap-0.5">
            {criteria.map((_, i) => (
              <div
                key={i}
                className={`h-full flex-1 transition-all duration-300 ${
                  i < satisfiedCount
                    ? isComplete
                      ? 'bg-emerald-500'
                      : satisfiedCount >= 3
                      ? 'bg-amber-500'
                      : 'bg-rose-500'
                    : 'bg-transparent'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );

  if (showDotGrid) {
    return (
      <div
        className="w-full flex items-center justify-center p-8 sm:p-12 rounded-3xl border border-line/80 bg-surface "
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(148, 163, 184, 0.25) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      >
        {content}
      </div>
    );
  }

  return content;
};

