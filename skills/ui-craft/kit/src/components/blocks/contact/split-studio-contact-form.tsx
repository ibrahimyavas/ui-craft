// Ported from MyUILibrary (SplitStudioContactForm) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Check } from "@/lib/icons";

export interface SocialLink {
  label: string;
  href?: string;
}

export interface SplitStudioContactFormProps {
  headlineLine1?: string;
  headlineLine2?: string;
  monogram?: string;
  studioName?: string;
  studioAddress?: string;
  socials?: SocialLink[];
  formTitle?: string;
  submitBtnText?: string;
  privacyText?: string;
  privacyLinkText?: string;
  onSubmit?: (data: {
    firstName: string;
    lastName: string;
    email: string;
    company: string;
    message: string;
  }) => void;
  className?: string;
}

export const SplitStudioContactForm: React.FC<SplitStudioContactFormProps> = ({
  headlineLine1 = 'Ready to create',
  headlineLine2 = 'something amazing?',
  monogram = 'PS',
  studioName = 'Pixel Studio Creative',
  studioAddress = '12 Design Ave, San Francisco, CA',
  socials = [
    { label: 'LinkedIn', href: '#' },
    { label: 'Instagram', href: '#' },
    { label: 'Facebook', href: '#' },
    { label: 'Twitter', href: '#' },
  ],
  formTitle = 'Contact us',
  submitBtnText = 'Submit',
  privacyText = 'I have read and understood the',
  privacyLinkText = 'privacy statement',
  onSubmit,
  className = '',
}) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    message: '',
  });
  const [agreed, setAgreed] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email) return;
    onSubmit?.(formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ firstName: '', lastName: '', email: '', company: '', message: '' });
      setAgreed(false);
    }, 4000);
  };

  return (
    <section
      className={`relative w-full rounded-3xl bg-[#08090C] border border-surface/10 text-white overflow-hidden p-6 sm:p-12 lg:p-16 shadow-2xl select-none ${className}`}
    >
      {/* Ambient background glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[350px] bg-surface/[0.02] blur-3xl rounded-full pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
        {/* Left Column: Headline & Studio Details */}
        <div className="lg:col-span-5 flex flex-col justify-between text-left">
          {/* Top Big Headline */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.12]">
              <span className="block">{headlineLine1}</span>
              <span className="block text-slate-100">{headlineLine2}</span>
            </h2>
          </div>

          {/* Bottom Studio Info */}
          <div className="mt-12 lg:mt-0 pt-8 border-t border-surface/5 lg:border-t-0">
            {/* Monogram Badge */}
            <div className="w-10 h-10 rounded-full bg-surface/5 border border-surface/10 flex items-center justify-center font-mono text-xs font-bold text-slate-200 mb-4 shadow-inner">
              {monogram}
            </div>

            {/* Address */}
            <p className="text-sm font-semibold text-white tracking-tight">
              {studioName}
            </p>
            <p className="text-xs text-fg-subtle mt-0.5">
              {studioAddress}
            </p>

            {/* Social Links Row */}
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-fg-subtle font-medium">
              {socials.map((s, idx) => (
                <a
                  key={idx}
                  href={s.href || '#'}
                  className="hover:text-white transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Contact Us Form */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <h3 className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-8">
            {formTitle}
          </h3>

          {isSubmitted ? (
            <div className="p-8 rounded-2xl bg-surface/5 border border-emerald-500/30 text-emerald-300 flex flex-col items-center justify-center text-center gap-2">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 mb-1">
                <Check className="w-5 h-5" />
              </div>
              <p className="text-base font-bold text-white">Mesajınız başarıyla iletildi!</p>
              <p className="text-xs text-fg-subtle">En kısa sürede sizinle iletişime geçeceğiz.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: First name & Last name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    placeholder="First name"
                    className="w-full bg-transparent border-b border-surface/15 py-2.5 text-xs sm:text-sm text-white placeholder:text-fg-muted focus:border-surface outline-none transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    placeholder="Last name"
                    className="w-full bg-transparent border-b border-surface/15 py-2.5 text-xs sm:text-sm text-white placeholder:text-fg-muted focus:border-surface outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Row 2: Email */}
              <div>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Email"
                  className="w-full bg-transparent border-b border-surface/15 py-2.5 text-xs sm:text-sm text-white placeholder:text-fg-muted focus:border-surface outline-none transition-colors"
                />
              </div>

              {/* Row 3: Company */}
              <div>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Company"
                  className="w-full bg-transparent border-b border-surface/15 py-2.5 text-xs sm:text-sm text-white placeholder:text-fg-muted focus:border-surface outline-none transition-colors"
                />
              </div>

              {/* Row 4: Message */}
              <div>
                <textarea
                  rows={2}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Type your message..."
                  className="w-full bg-transparent border-b border-surface/15 py-2.5 text-xs sm:text-sm text-white placeholder:text-fg-muted focus:border-surface outline-none transition-colors resize-none"
                />
              </div>

              {/* Row 5: Privacy Statement Checkbox */}
              <div className="pt-2 flex items-center gap-2.5 cursor-pointer" onClick={() => setAgreed(!agreed)}>
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                    agreed
                      ? 'border-surface bg-surface text-fg'
                      : 'border-surface/30 bg-transparent hover:border-surface/60'
                  }`}
                >
                  {agreed && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                </div>

                <label className="text-[11px] sm:text-xs text-fg-subtle cursor-pointer">
                  <span>{privacyText} </span>
                  <span className="underline text-fg-subtle hover:text-white">{privacyLinkText}</span>
                </label>
              </div>

              {/* Row 6: Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="px-8 py-3 rounded-2xl bg-surface hover:bg-canvas-subtle active:scale-95 text-fg font-semibold text-xs tracking-wide transition-all cursor-pointer shadow-lg shadow-white/5"
                >
                  {submitBtnText}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

