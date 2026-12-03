// Ported from MyUILibrary (NorthwindAccountChooserCard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Plus, Check, ArrowRight } from "@/lib/icons";

export interface SavedAccountItem {
  id: string;
  initials: string;
  name: string;
  email: string;
  statusText: string;
  statusType: 'active' | 'recent' | 'expired';
}

export interface NorthwindAccountChooserCardProps {
  title?: string;
  subtitle?: string;
  targetDestination?: string;
  accounts?: SavedAccountItem[];
  defaultAccountId?: string;
  className?: string;
  onSelectAccount?: (account: SavedAccountItem) => void;
  onUseAnotherAccount?: () => void;
  onSignOutOfAll?: () => void;
}

export const DEFAULT_SAVED_ACCOUNTS: SavedAccountItem[] = [
  {
    id: 'acc-1',
    initials: 'DW',
    name: 'Dana Whitfield',
    email: 'dana.whitfield@northwind.com',
    statusText: 'Signed in 4 hours ago',
    statusType: 'active',
  },
  {
    id: 'acc-2',
    initials: 'MP',
    name: 'Mina Park',
    email: 'mina.park@northwind.com',
    statusText: 'Signed in yesterday',
    statusType: 'recent',
  },
  {
    id: 'acc-3',
    initials: 'DW',
    name: 'D. Whitfield (contractor)',
    email: 'd.whitfield@ardentfreight.co',
    statusText: 'Session expired, sign in again',
    statusType: 'expired',
  },
];

export const NorthwindAccountChooserCard: React.FC<NorthwindAccountChooserCardProps> = ({
  title = 'Choose an account',
  subtitle = 'This browser remembers three Northwind accounts.',
  targetDestination = 'Northwind Operations',
  accounts = DEFAULT_SAVED_ACCOUNTS,
  defaultAccountId = 'acc-1',
  className = '',
  onSelectAccount,
  onUseAnotherAccount,
  onSignOutOfAll,
}) => {
  const [selectedId, setSelectedId] = useState(defaultAccountId);

  const selectedAccount = accounts.find((a) => a.id === selectedId) || accounts[0];

  const handleContinue = () => {
    if (selectedAccount) {
      onSelectAccount?.(selectedAccount);
    }
  };

  return (
    <div className={`w-full max-w-md mx-auto space-y-5 font-sans text-left ${className}`}>
      <div className="w-full rounded-2xl bg-surface border border-line p-6 sm:p-8 shadow-xl dark:shadow-2xl space-y-5 select-none transition-colors">
        {/* Brand Icon */}
        <div className="w-8 h-8 rounded-lg bg-inverse text-white border border-fg flex items-center justify-center font-black text-sm tracking-tight shadow-sm">
          N
        </div>

        {/* Heading & Subtitle */}
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-fg tracking-tight">{title}</h2>
          <p className="text-xs text-fg-muted ">{subtitle}</p>
        </div>

        {/* Accounts List */}
        <div className="space-y-2">
          {accounts.map((acc) => {
            const isSelected = acc.id === selectedId;

            return (
              <div
                key={acc.id}
                onClick={() => setSelectedId(acc.id)}
                className={`p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-canvas-subtle border-line-strong shadow-sm'
                    : 'bg-surface-muted/70 border-line hover:border-line-strong '
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {/* Initials Avatar */}
                  <div className="w-8 h-8 rounded-full bg-surface border border-line flex items-center justify-center text-xs font-bold text-fg font-mono shrink-0">
                    {acc.initials}
                  </div>

                  {/* Name, Email, Status */}
                  <div className="space-y-0.5 min-w-0">
                    <div className="text-xs font-bold text-fg tracking-tight truncate">
                      {acc.name}
                    </div>
                    <div className="text-[11px] text-fg-muted truncate">
                      {acc.email}
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px]">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          acc.statusType === 'expired'
                            ? 'bg-amber-400'
                            : 'bg-emerald-400'
                        }`}
                      />
                      <span
                        className={
                          acc.statusType === 'expired'
                            ? 'text-amber-600 dark:text-amber-400/90'
                            : 'text-fg-muted '
                        }
                      >
                        {acc.statusText}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Selected Checkmark */}
                {isSelected && (
                  <Check className="w-4 h-4 text-fg shrink-0 ml-2" />
                )}
              </div>
            );
          })}

          {/* Use another account option (Dashed Box) */}
          <div
            onClick={onUseAnotherAccount}
            className="p-3.5 rounded-xl border border-dashed border-line-strong hover:border-line-strong bg-surface-muted/50 transition-all flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-full bg-surface border border-line flex items-center justify-center text-fg-muted group-hover:text-fg transition-colors shrink-0">
              <Plus className="w-4 h-4" />
            </div>
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-fg group-hover:text-fg transition-colors">
                Use another account
              </div>
              <div className="text-[11px] text-fg-muted ">
                Sign in with a different email or provider
              </div>
            </div>
          </div>
        </div>

        {/* Primary Continue Button */}
        <button
          type="button"
          onClick={handleContinue}
          className="w-full py-2.5 px-4 rounded-xl bg-fg hover:bg-fg/85 text-canvas text-xs sm:text-sm font-bold shadow-md transition-all active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2"
        >
          <span>Continue to {targetDestination}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        {/* Sign In Caption */}
        {selectedAccount && (
          <p className="text-[11px] text-fg-muted text-center truncate">
            Signing in as {selectedAccount.email}
          </p>
        )}
      </div>

      {/* Sign Out of All Accounts Link */}
      <div className="text-center text-xs text-fg-muted ">
        Finished on this device?{' '}
        <button
          type="button"
          onClick={onSignOutOfAll}
          className="text-fg font-semibold underline underline-offset-4 hover:text-fg transition-colors cursor-pointer"
        >
          Sign out of all accounts
        </button>
      </div>
    </div>
  );
};

// Convenient Aliases
export const MultiAccountChooserModal = NorthwindAccountChooserCard;
export const FastAccountSwitcherCard = NorthwindAccountChooserCard;
