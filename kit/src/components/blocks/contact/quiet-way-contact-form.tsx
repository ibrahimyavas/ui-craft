// Ported from MyUILibrary (QuietWayContactForm) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Check } from "@/lib/icons";

export interface QuietWayContactFormProps {
  headlinePrefix?: string;
  headlineItalic?: string;
  description?: string;
  submitBtnText?: string;
  onSubmit?: (data: {
    firstName: string;
    lastName: string;
    email: string;
    companySize: string;
    message: string;
  }) => void;
  className?: string;
}

export const QuietWayContactForm: React.FC<QuietWayContactFormProps> = ({
  headlinePrefix = 'Talk to the team that built the',
  headlineItalic = 'quiet way.',
  description = 'Send us a note and we will reply within a business day — no sales script, no follow-up drip, just a real conversation.',
  submitBtnText = 'Send message',
  onSubmit,
  className = '',
}) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    companySize: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email) return;
    onSubmit?.(formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ firstName: '', lastName: '', email: '', companySize: '', message: '' });
    }, 4000);
  };

  return (
    <section
      className={`relative w-full rounded-3xl bg-[#08090C] border border-surface/10 text-white overflow-hidden p-6 sm:p-12 lg:p-16 shadow-2xl flex flex-col items-center text-center select-none ${className}`}
    >
      {/* Centered Editorial Header */}
      <div className="max-w-2xl">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
          <span>{headlinePrefix} </span>
          <span className="font-serif italic font-normal text-slate-100">{headlineItalic}</span>
        </h2>
        <p className="mt-4 text-xs sm:text-sm text-fg-subtle font-normal leading-relaxed max-w-xl mx-auto">
          {description}
        </p>
      </div>

      {/* Centered Form Card */}
      <div className="w-full max-w-xl mt-10 p-6 sm:p-8 rounded-2xl bg-[#0F1016] border border-surface/10 text-left shadow-xl">
        {isSubmitted ? (
          <div className="py-12 flex flex-col items-center justify-center text-center gap-2">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-2">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white">Mesajınız başarıyla iletildi!</h4>
            <p className="text-xs text-fg-subtle max-w-sm">
              Ekibimiz 1 iş günü içinde sizinle bizzat irtibata geçecektir.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {/* Row 1: First name & Last name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-medium text-fg-subtle mb-1.5">
                  First name*
                </label>
                <input
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  placeholder="Enter your first name*"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 focus:bg-surface/[0.06] outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-fg-subtle mb-1.5">
                  Last name*
                </label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  placeholder="Enter your last name*"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 focus:bg-surface/[0.06] outline-none transition-all"
                />
              </div>
            </div>

            {/* Row 2: Email */}
            <div>
              <label className="block text-[11px] font-medium text-fg-subtle mb-1.5">
                Email address*
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter email address*"
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 focus:bg-surface/[0.06] outline-none transition-all"
              />
            </div>

            {/* Row 3: Company size */}
            <div>
              <label className="block text-[11px] font-medium text-fg-subtle mb-1.5">
                Company size*
              </label>
              <select
                value={formData.companySize}
                onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14151C] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all cursor-pointer"
              >
                <option value="" disabled>Enter your company size*</option>
                <option value="1-10">1 - 10 employees</option>
                <option value="11-50">11 - 50 employees</option>
                <option value="51-200">51 - 200 employees</option>
                <option value="201-1000">201 - 1,000 employees</option>
                <option value="1000+">1,000+ employees</option>
              </select>
            </div>

            {/* Row 4: Message */}
            <div>
              <label className="block text-[11px] font-medium text-fg-subtle mb-1.5">
                Message
              </label>
              <textarea
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Enter your message"
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 focus:bg-surface/[0.06] outline-none transition-all resize-none"
              />
            </div>

            {/* Submit button */}
            <div className="pt-2 flex justify-center">
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-2.5 rounded-full bg-surface hover:bg-canvas-subtle active:scale-95 text-fg font-semibold text-xs tracking-wide transition-all cursor-pointer shadow-lg shadow-white/5"
              >
                {submitBtnText}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

