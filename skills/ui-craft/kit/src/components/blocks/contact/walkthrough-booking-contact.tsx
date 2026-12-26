// Ported from MyUILibrary (WalkthroughBookingContact) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Check } from "@/lib/icons";

export interface WalkthroughBookingContactProps {
  headlineLine1?: string;
  headlineLine2?: string;
  expectationsTitle?: string;
  expectations?: string[];
  socialProofNames?: string;
  socialProofSub?: string;
  formTitle?: string;
  submitBtnText?: string;
  onSubmit?: (data: Record<string, string>) => void;
  className?: string;
}

export const WalkthroughBookingContact: React.FC<WalkthroughBookingContactProps> = ({
  headlineLine1 = 'A quieter way to',
  headlineLine2 = 'run your operations',
  expectationsTitle = 'What to expect on the call:',
  expectations = [
    'A calm, zero-pressure walkthrough of the platform',
    'A look at how teams like yours are using it today',
    'A quick tour of pricing, plans, and what\'s included',
    'Straight answers on setup, migration, and support',
  ],
  socialProofNames = 'Alex Miron, Jules Park & Sam Oduya',
  socialProofSub = 'plus 400+ ops leaders across fast and mid-market',
  formTitle = 'Book a live, 20-minute walkthrough',
  submitBtnText = 'Book my walkthrough',
  onSubmit,
  className = '',
}) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    workEmail: '',
    country: 'United States',
    phone: '',
    companyName: '',
    websiteUrl: '',
    jobTitle: '',
    teamSize: '11-50',
    referral: '',
  });
  const [isBooked, setIsBooked] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.workEmail) return;
    onSubmit?.(formData);
    setIsBooked(true);
    setTimeout(() => {
      setIsBooked(false);
      setFormData({
        firstName: '',
        lastName: '',
        workEmail: '',
        country: 'United States',
        phone: '',
        companyName: '',
        websiteUrl: '',
        jobTitle: '',
        teamSize: '11-50',
        referral: '',
      });
    }, 4000);
  };

  return (
    <section
      className={`relative w-full rounded-3xl bg-[#08090C] border border-surface/10 text-white overflow-hidden p-6 sm:p-12 lg:p-16 shadow-2xl select-none ${className}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Serif Headline & What to Expect List */}
        <div className="lg:col-span-5 flex flex-col justify-between text-left">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white tracking-tight leading-tight">
              <span className="block">{headlineLine1}</span>
              <span className="block text-slate-200">{headlineLine2}</span>
            </h2>

            {/* Checklist */}
            <div className="mt-8">
              <p className="text-xs font-semibold text-fg-subtle mb-3 tracking-wide">
                {expectationsTitle}
              </p>
              <ul className="space-y-3">
                {expectations.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-fg-subtle font-normal leading-relaxed">
                    <div className="w-4 h-4 rounded-full bg-surface/10 flex items-center justify-center text-slate-200 shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Social Proof with Avatar Badges */}
          <div className="mt-10 pt-6 border-t border-surface/10">
            <p className="text-[11px] font-bold text-fg-subtle mb-2">
              Reviewed by operators we trust
            </p>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2 overflow-hidden">
                <img
                  className="inline-block h-7 w-7 rounded-full ring-2 ring-[#08090C] object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                  alt="Avatar 1"
                />
                <img
                  className="inline-block h-7 w-7 rounded-full ring-2 ring-[#08090C] object-cover"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                  alt="Avatar 2"
                />
                <img
                  className="inline-block h-7 w-7 rounded-full ring-2 ring-[#08090C] object-cover"
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80"
                  alt="Avatar 3"
                />
              </div>
              <div className="text-[11px] leading-tight">
                <p className="font-semibold text-white">{socialProofNames}</p>
                <p className="text-fg-muted text-[10px]">{socialProofSub}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: 20-minute walkthrough booking form */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0E0F16] border border-surface/10 shadow-xl">
            <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-5">
              {formTitle}
            </h3>

            {isBooked ? (
              <div className="py-12 flex flex-col items-center justify-center text-center gap-2">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-2">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white">Rezervasyonunuz Alındı!</h4>
                <p className="text-xs text-fg-subtle max-w-sm">
                  Takvim davetiyesi ve 20 dakikalık platform turu bağlantısı e-postanıza iletildi.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
                {/* First name & Last name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    placeholder="First name*"
                    className="w-full px-3 py-2 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all"
                  />
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    placeholder="Last name*"
                    className="w-full px-3 py-2 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all"
                  />
                </div>

                {/* Work email */}
                <input
                  type="email"
                  required
                  value={formData.workEmail}
                  onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                  placeholder="Work email*"
                  className="w-full px-3 py-2 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all"
                />

                {/* Country & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#14151C] border border-surface/10 text-white focus:border-surface/30 outline-none transition-all cursor-pointer"
                  >
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Germany">Germany</option>
                    <option value="Turkey">Turkey</option>
                    <option value="France">France</option>
                  </select>

                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (Phone number)"
                    className="w-full px-3 py-2 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all"
                  />
                </div>

                {/* Company name & Website URL */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="Company name*"
                    className="w-full px-3 py-2 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all"
                  />
                  <input
                    type="url"
                    value={formData.websiteUrl}
                    onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                    placeholder="Website URL*"
                    className="w-full px-3 py-2 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all"
                  />
                </div>

                {/* Job title & Team size */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={formData.jobTitle}
                    onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                    placeholder="Job title*"
                    className="w-full px-3 py-2 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all"
                  />
                  <select
                    value={formData.teamSize}
                    onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#14151C] border border-surface/10 text-white focus:border-surface/30 outline-none transition-all cursor-pointer"
                  >
                    <option value="1-10">1 - 10 employees</option>
                    <option value="11-50">11 - 50 employees</option>
                    <option value="51-200">51 - 200 employees</option>
                    <option value="201-1000">201 - 1,000 employees</option>
                    <option value="1000+">1,000+ employees</option>
                  </select>
                </div>

                {/* How did you hear about us */}
                <input
                  type="text"
                  value={formData.referral}
                  onChange={(e) => setFormData({ ...formData, referral: e.target.value })}
                  placeholder="How did you hear about us?"
                  className="w-full px-3 py-2 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all"
                />

                <p className="text-[10px] text-fg-muted leading-normal pt-1">
                  We only use this information to get in touch about your demo. You can unsubscribe from follow-ups anytime.
                </p>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-full bg-surface hover:bg-canvas-subtle active:scale-98 text-fg font-semibold text-xs tracking-wide transition-all cursor-pointer shadow-lg shadow-white/5"
                  >
                    {submitBtnText}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

