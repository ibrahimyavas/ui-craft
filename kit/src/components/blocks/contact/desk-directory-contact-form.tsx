// Ported from MyUILibrary (DeskDirectoryContactForm) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ArrowUpRight, Check } from "@/lib/icons";

export interface DeskTeamMember {
  category: string;
  name: string;
  email: string;
  avatarUrl: string;
}

export interface DeskDirectoryContactFormProps {
  headlinePrefix?: string;
  headlineItalic?: string;
  teamMembers?: DeskTeamMember[];
  addressLine1?: string;
  addressLine2?: string;
  phoneText?: string;
  phoneHours?: string;
  formTitle1?: string;
  formTitle2?: string;
  submitBtnText?: string;
  onSubmit?: (data: Record<string, string>) => void;
  className?: string;
}

export const DeskDirectoryContactForm: React.FC<DeskDirectoryContactFormProps> = ({
  headlinePrefix = 'Reach the right desk,',
  headlineItalic = 'first time.',
  teamMembers = [
    {
      category: 'General enquiries',
      name: 'Marta Verson',
      email: 'marta@framefield.studio',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    },
    {
      category: 'New business',
      name: 'Theo Reyes',
      email: 'theo@framefield.studio',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    },
    {
      category: 'Press & partnerships',
      name: 'Imogen Clarke',
      email: 'press@framefield.studio',
      avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
    },
    {
      category: 'Careers',
      name: 'David Cox',
      email: 'join@framefield.studio',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    },
  ],
  addressLine1 = 'The Old Tannery',
  addressLine2 = '46 Foumier Street, London E1 6QE',
  phoneText = '+44 20 7946 0931',
  phoneHours = '9am - 6pm, Mon to Fri',
  formTitle1 = 'Or fill in the form —',
  formTitle2 = "we'll reach out.",
  submitBtnText = 'Send message',
  onSubmit,
  className = '',
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    enquiryType: '',
    message: '',
  });
  const [agreed, setAgreed] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email) return;
    onSubmit?.(formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        fullName: '',
        email: '',
        company: '',
        enquiryType: '',
        message: '',
      });
      setAgreed(false);
    }, 4000);
  };

  return (
    <section
      className={`relative w-full rounded-3xl bg-[#090A0E] border border-surface/10 text-white overflow-hidden p-6 sm:p-12 lg:p-16 shadow-2xl select-none ${className}`}
    >
      {/* Top Left "NEW" Tag */}
      <div className="absolute top-4 left-4 z-20">
        <span className="px-2.5 py-1 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-300 font-mono text-[10px] font-bold tracking-wider uppercase">
          NEW
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Headline, 4 Team Desks & Studio Location */}
        <div className="lg:col-span-6 flex flex-col justify-between text-left">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              <span>{headlinePrefix} </span>
              <span className="font-serif italic font-normal text-slate-100">{headlineItalic}</span>
            </h2>

            {/* 4 Team Member Direct Desks Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
              {teamMembers.map((member, idx) => (
                <div key={idx} className="flex flex-col text-left group">
                  <span className="text-[11px] font-semibold text-fg-subtle mb-2">
                    {member.category}
                  </span>
                  <div className="flex items-center gap-2.5">
                    <img
                      src={member.avatarUrl}
                      alt={member.name}
                      className="w-8 h-8 rounded-full object-cover ring-1 ring-surface/10"
                    />
                    <div>
                      <p className="text-xs font-bold text-white leading-tight">
                        {member.name}
                      </p>
                      <a
                        href={`mailto:${member.email}`}
                        className="inline-flex items-center gap-1 text-[11px] text-fg-subtle group-hover:text-slate-200 transition-colors mt-0.5"
                      >
                        <span>{member.email}</span>
                        <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Location & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12 pt-8 border-t border-surface/10">
            <div>
              <span className="text-[11px] font-bold text-fg-subtle block mb-1">
                Find us
              </span>
              <p className="text-xs text-white font-medium">{addressLine1}</p>
              <p className="text-xs text-fg-subtle">{addressLine2}</p>
            </div>
            <div>
              <span className="text-[11px] font-bold text-fg-subtle block mb-1">
                Talk to us
              </span>
              <p className="text-xs text-white font-medium">{phoneText}</p>
              <p className="text-xs text-fg-subtle">{phoneHours}</p>
            </div>
          </div>
        </div>

        {/* Right Column: Or fill in the form */}
        <div className="lg:col-span-6 flex flex-col justify-center text-left">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#111218] border border-surface/10 shadow-xl">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug mb-6">
              <span className="block">{formTitle1}</span>
              <span className="block text-fg-subtle">{formTitle2}</span>
            </h3>

            {isSubmitted ? (
              <div className="py-12 flex flex-col items-center justify-center text-center gap-2">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-2">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white">Mesajınız Alındı!</h4>
                <p className="text-xs text-fg-subtle max-w-sm">
                  İlgili departmanımız en geç mesai saatleri içinde dönüş sağlayacaktır.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                {/* Full name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-fg-subtle mb-1">
                      Full name*
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Alex Morgan"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-fg-subtle mb-1">
                      Email*
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Company & Type of enquiry */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-fg-subtle mb-1">
                      Company
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Optional"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-fg-subtle mb-1">
                      Type of enquiry
                    </label>
                    <select
                      value={formData.enquiryType}
                      onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#151720] border border-surface/10 text-white focus:border-surface/30 outline-none transition-all cursor-pointer"
                    >
                      <option value="">Please select</option>
                      <option value="new-project">New Project</option>
                      <option value="general">General Enquiry</option>
                      <option value="press">Press & Media</option>
                      <option value="careers">Careers</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[11px] font-medium text-fg-subtle mb-1">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your project, timeline, and budget"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all resize-none"
                  />
                </div>

                {/* Privacy checkbox & Submit button row */}
                <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div
                    className="flex items-center gap-2 cursor-pointer select-none"
                    onClick={() => setAgreed(!agreed)}
                  >
                    <div
                      className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                        agreed
                          ? 'border-surface bg-surface text-fg'
                          : 'border-surface/30 bg-transparent hover:border-surface/60'
                      }`}
                    >
                      {agreed && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </div>
                    <span className="text-[11px] text-fg-subtle">
                      I have read and agreed to the{' '}
                      <span className="underline text-fg-subtle">Privacy Policy</span>
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-surface hover:bg-canvas-subtle active:scale-95 text-fg font-semibold text-xs tracking-wide transition-all cursor-pointer shadow-lg shadow-white/5"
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

