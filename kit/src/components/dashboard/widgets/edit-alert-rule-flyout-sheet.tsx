// Ported from MyUILibrary (EditAlertRuleFlyoutSheet) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { X, ChevronDown, Check } from "@/lib/icons";

export interface AlertRuleData {
  ruleName: string;
  deliverTo: string;
  triggerThreshold: string;
  note: string;
  ruleEnabled: boolean;
}

export interface EditAlertRuleFlyoutSheetProps {
  isOpen?: boolean;
  initialData?: AlertRuleData;
  onClose?: () => void;
  onSave?: (data: AlertRuleData) => void;
  channels?: string[];
  className?: string;
}

export const DEFAULT_ALERT_RULE: AlertRuleData = {
  ruleName: 'Error rate spike',
  deliverTo: 'Slack',
  triggerThreshold: '5% / 5 min',
  note: 'Page the on-call engineer when errors climb.',
  ruleEnabled: true,
};

export const DEFAULT_CHANNELS: string[] = [
  'Slack',
  'PagerDuty',
  'Email',
  'Discord',
  'Webhook',
];

export const EditAlertRuleFlyoutSheet: React.FC<EditAlertRuleFlyoutSheetProps> = ({
  isOpen = true,
  initialData = DEFAULT_ALERT_RULE,
  onClose,
  onSave,
  channels = DEFAULT_CHANNELS,
  className = '',
}) => {
  const [formData, setFormData] = useState<AlertRuleData>(initialData);
  const [isSelectOpen, setIsSelectOpen] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave?.(formData);
  };

  return (
    <div className={`relative w-full min-h-[520px] flex justify-end bg-black/60 rounded-3xl overflow-hidden select-none border border-surface/5 ${className}`}>
      {/* Dimmed Background Overlay */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity cursor-pointer"
      />

      {/* Slide-over Right Drawer Panel */}
      <div className="relative w-full max-w-md sm:w-[420px] bg-[#0E0F14] border-l border-surface/5 h-full flex flex-col justify-between p-6 sm:p-7 shadow-2xl z-10 text-left">
        <div className="space-y-6">
          {/* Top Header */}
          <div className="flex items-center justify-between pb-3 border-b border-surface/5">
            <h3 className="text-sm font-bold text-white tracking-tight">
              Edit alert rule
            </h3>
            <button
              type="button"
              onClick={onClose}
              className="w-7 h-7 rounded-lg bg-surface/[0.04] hover:bg-surface/10 text-fg-subtle hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Form Fields */}
          <div className="space-y-4 text-xs">
            {/* Field 1: Rule Name */}
            <div className="space-y-1.5">
              <label className="font-semibold text-fg-subtle block">
                Rule name
              </label>
              <input
                type="text"
                value={formData.ruleName}
                onChange={(e) => setFormData({ ...formData, ruleName: e.target.value })}
                placeholder="Rule name"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14161F] border border-surface/5 text-white placeholder-fg-subtle focus:outline-none focus:border-surface/20 transition-all font-medium"
              />
            </div>

            {/* Field 2: Deliver To (Dropdown) */}
            <div className="space-y-1.5 relative">
              <label className="font-semibold text-fg-subtle block">
                Deliver to
              </label>
              <button
                type="button"
                onClick={() => setIsSelectOpen(!isSelectOpen)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14161F] border border-surface/5 text-white flex items-center justify-between hover:bg-[#181B26] transition-colors cursor-pointer"
              >
                <span className="font-medium">{formData.deliverTo}</span>
                <ChevronDown className={`w-4 h-4 text-fg-subtle transition-transform ${isSelectOpen ? 'rotate-180' : ''}`} />
              </button>

              {isSelectOpen && (
                <div className="absolute top-full left-0 right-0 mt-1.5 bg-[#14161F] border border-surface/10 rounded-xl shadow-2xl p-1.5 z-20 space-y-1">
                  {channels.map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => {
                        setFormData({ ...formData, deliverTo: ch });
                        setIsSelectOpen(false);
                      }}
                      className={`w-full px-3 py-2 rounded-lg text-left flex items-center justify-between transition-colors cursor-pointer ${
                        formData.deliverTo === ch
                          ? 'bg-surface/10 text-white font-semibold'
                          : 'text-fg-subtle hover:bg-surface/5 hover:text-white'
                      }`}
                    >
                      <span>{ch}</span>
                      {formData.deliverTo === ch && <Check className="w-3.5 h-3.5 text-white" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Field 3: Trigger Threshold */}
            <div className="space-y-1.5">
              <label className="font-semibold text-fg-subtle block">
                Trigger threshold
              </label>
              <input
                type="text"
                value={formData.triggerThreshold}
                onChange={(e) => setFormData({ ...formData, triggerThreshold: e.target.value })}
                placeholder="5% / 5 min"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14161F] border border-surface/5 text-white placeholder-fg-subtle focus:outline-none focus:border-surface/20 transition-all font-medium font-mono"
              />
            </div>

            {/* Field 4: Note */}
            <div className="space-y-1.5">
              <label className="font-semibold text-fg-subtle block">
                Note
              </label>
              <textarea
                rows={3}
                value={formData.note}
                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                placeholder="Add instructions or context..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14161F] border border-surface/5 text-white placeholder-fg-subtle focus:outline-none focus:border-surface/20 transition-all font-medium resize-none leading-relaxed"
              />
            </div>

            {/* Field 5: Rule Enabled Toggle Switch */}
            <div className="pt-2 flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="font-semibold text-white block">Rule enabled</span>
                <span className="text-[11px] text-fg-subtle block">
                  Turn off to pause without deleting.
                </span>
              </div>

              {/* Toggle Switch */}
              <button
                type="button"
                role="switch"
                aria-checked={formData.ruleEnabled}
                onClick={() => setFormData({ ...formData, ruleEnabled: !formData.ruleEnabled })}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  formData.ruleEnabled ? 'bg-surface' : 'bg-inverse-hover'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-black shadow-lg ring-0 transition duration-200 ease-in-out ${
                    formData.ruleEnabled ? 'translate-x-5' : 'translate-x-0 bg-line-strong'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer Actions */}
        <div className="flex items-center justify-end gap-2.5 pt-6 border-t border-surface/5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-fg-subtle hover:text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 rounded-xl bg-surface hover:bg-line text-fg text-xs font-bold transition-all cursor-pointer shadow-md shadow-white/5 active:scale-95"
          >
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const EditAlertFlyoutDrawer = EditAlertRuleFlyoutSheet;
export const SlideOverAlertRuleEditor = EditAlertRuleFlyoutSheet;
export const DevOpsAlertRuleConfigSheet = EditAlertRuleFlyoutSheet;

