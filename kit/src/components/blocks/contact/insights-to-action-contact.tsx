// Ported from MyUILibrary (InsightsToActionContact) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Check } from "@/lib/icons";

export interface InsightFeaturePoint {
  title: string;
  description: string;
}

export interface InsightsToActionContactProps {
  headlineLine1?: string;
  headlineLine2?: string;
  description?: string;
  points?: InsightFeaturePoint[];
  submitBtnText?: string;
  onSubmit?: (data: Record<string, string>) => void;
  className?: string;
}

export const InsightsToActionContact: React.FC<InsightsToActionContactProps> = ({
  headlineLine1 = 'Turn insights',
  headlineLine2 = 'into action',
  description = 'Connect with a specialist to unify your research, reports, and feedback into one secure workflow — and see the outcomes that actually move the roadmap.',
  points = [
    {
      title: 'A strategic consultation',
      description: 'Share your goals and constraints — we will map how the platform fits your stack.',
    },
    {
      title: 'Tailored walkthrough',
      description: "See the workflows and capabilities most relevant to your team's priorities.",
    },
    {
      title: 'Enterprise readiness',
      description: 'Discuss security, compliance, and scale with a specialist, not a vendor.',
    },
    {
      title: 'Proof of value',
      description: 'Leave with benchmarks, pricing context, and a practical rollout path.',
    },
  ],
  submitBtnText = 'Request consultation',
  onSubmit,
  className = '',
}) => {
  const [formData, setFormData] = useState({
    workEmail: '',
    firstName: '',
    lastName: '',
    companyName: '',
    jobTitle: '',
    companySize: '',
    phone: '',
    notes: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.workEmail || !formData.firstName) return;
    onSubmit?.(formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        workEmail: '',
        firstName: '',
        lastName: '',
        companyName: '',
        jobTitle: '',
        companySize: '',
        phone: '',
        notes: '',
      });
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Headline & 4 Strategic Consultation Points */}
        <div className="lg:col-span-6 flex flex-col justify-center text-left">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
            <span className="block">{headlineLine1}</span>
            <span className="block text-slate-200">{headlineLine2}</span>
          </h2>

          <p className="mt-4 text-xs sm:text-sm text-fg-subtle font-normal leading-relaxed max-w-lg">
            {description}
          </p>

          <div className="mt-8 space-y-5">
            {points.map((pt, idx) => (
              <div key={idx} className="flex items-start gap-3 text-left">
                <div className="w-2 h-2 rounded-full bg-surface mt-1.5 shrink-0 shadow-sm shadow-white" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white tracking-tight">
                    {pt.title}
                  </h4>
                  <p className="mt-0.5 text-xs text-fg-subtle font-normal leading-relaxed">
                    {pt.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Specialist Consultation Form */}
        <div className="lg:col-span-6 flex flex-col justify-center text-left">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#111218] border border-surface/10 shadow-xl">
            {isSubmitted ? (
              <div className="py-12 flex flex-col items-center justify-center text-center gap-2">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-2">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white">Talep Alındı!</h4>
                <p className="text-xs text-fg-subtle max-w-sm">
                  Uzmanımız sizin için hazırlanmış yol haritası ve stack analizi ile dönüş yapacaktır.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
                {/* Work email */}
                <div>
                  <label className="block text-[11px] font-medium text-fg-subtle mb-1">
                    Work email*
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.workEmail}
                    onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all"
                  />
                </div>

                {/* First name & Last name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-fg-subtle mb-1">
                      First name*
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      placeholder="Alex"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-fg-subtle mb-1">
                      Last name*
                    </label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      placeholder="Morgan"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Company name */}
                <div>
                  <label className="block text-[11px] font-medium text-fg-subtle mb-1">
                    Company name*
                  </label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="Acme Inc."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all"
                  />
                </div>

                {/* Job title & Company size */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-fg-subtle mb-1">
                      Job title*
                    </label>
                    <input
                      type="text"
                      value={formData.jobTitle}
                      onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                      placeholder="Product Manager"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-fg-subtle mb-1">
                      Company size*
                    </label>
                    <select
                      value={formData.companySize}
                      onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#151720] border border-surface/10 text-white focus:border-surface/30 outline-none transition-all cursor-pointer"
                    >
                      <option value="">Please select</option>
                      <option value="1-50">1 - 50</option>
                      <option value="51-200">51 - 200</option>
                      <option value="201-1000">201 - 1,000</option>
                      <option value="1000+">1,000+</option>
                    </select>
                  </div>
                </div>

                {/* Phone number */}
                <div>
                  <label className="block text-[11px] font-medium text-fg-subtle mb-1">
                    Phone number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-1234"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all"
                  />
                </div>

                {/* Anything else you'd like to share */}
                <div>
                  <label className="block text-[11px] font-medium text-fg-subtle mb-1">
                    Anything else you'd like to share?
                  </label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Tell us about your current process, timeline, or requirements."
                    className="w-full px-3.5 py-2 rounded-xl bg-surface/[0.04] border border-surface/10 text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all resize-none"
                  />
                </div>

                <p className="text-[10px] text-fg-muted leading-normal pt-1">
                  We only use your details to contact you about our products and services. By submitting, you agree to our Terms and Privacy Policy.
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

