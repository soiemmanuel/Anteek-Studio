import { useMemo, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import {
  ESTIMATOR_ADDONS,
  ESTIMATOR_SCOPES,
  ESTIMATOR_TYPES,
} from '../data/agencyData';

export type ProjectTypeId = 'website' | 'webapp' | 'mobile' | 'design';
type ScopeId = (typeof ESTIMATOR_SCOPES)[number]['id'];

interface ContactSectionProps {
  selectedType: ProjectTypeId;
  onChangeType: (type: ProjectTypeId) => void;
  prefillNote?: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  brief?: string;
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Math.round(amount / 500) * 500);
}

export function ContactSection({
  selectedType,
  onChangeType,
  prefillNote,
}: ContactSectionProps) {
  const [scopeId, setScopeId] = useState<ScopeId>('mvp');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [brief, setBrief] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    email: string;
    projectLabel: string;
    estimateRange: string;
    timeline: string;
  } | null>(null);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const estimate = useMemo(() => {
    const typeOption =
      ESTIMATOR_TYPES.find((t) => t.id === selectedType) || ESTIMATOR_TYPES[1];
    const scopeOption =
      ESTIMATOR_SCOPES.find((s) => s.id === scopeId) || ESTIMATOR_SCOPES[0];

    const addonsCost = ESTIMATOR_ADDONS.filter((a) =>
      selectedAddons.includes(a.id),
    ).reduce((sum, item) => sum + item.cost, 0);

    const addonsWeeks = ESTIMATOR_ADDONS.filter((a) =>
      selectedAddons.includes(a.id),
    ).reduce((sum, item) => sum + item.weeks, 0);

    const min = typeOption.baseMin * scopeOption.multiplier + addonsCost;
    const max = typeOption.baseMax * scopeOption.multiplier + addonsCost;
    const weeksMin = typeOption.weeksMin + scopeOption.extraWeeks + addonsWeeks;
    const weeksMax = typeOption.weeksMax + scopeOption.extraWeeks + addonsWeeks;

    return {
      typeLabel: typeOption.label,
      scopeLabel: scopeOption.label,
      rangeText: `${formatCurrency(min)} – ${formatCurrency(max)}`,
      timelineText: `${weeksMin}–${weeksMax} weeks`,
    };
  }, [selectedType, scopeId, selectedAddons]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      nextErrors.email = 'Please enter your work email.';
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!brief.trim() || brief.trim().length < 15) {
      nextErrors.brief = 'Share a short project summary (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const refCode = `AS-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000),
    )}`;

    setSubmittedRef(refCode);
    setSubmittedSummary({
      name: name.trim(),
      email: email.trim(),
      projectLabel: `${estimate.typeLabel} · ${estimate.scopeLabel}`,
      estimateRange: estimate.rangeText,
      timeline: estimate.timelineText,
    });
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setSubmittedSummary(null);
    setName('');
    setEmail('');
    setCompany('');
    setBrief('');
    setErrors({});
  };

  return (
    <section id="contact" className="py-20 md:py-28 border-t border-[#E4E4DE]">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="max-w-2xl mb-12 md:mb-14">
          <p className="text-[13px] font-medium text-[#6E6E67] mb-3">
            Start a Project
          </p>
          <h2 className="font-display font-semibold text-[#121210] tracking-[-0.025em] leading-[1.1] text-[clamp(1.85rem,3vw,2.75rem)]">
            Scope your build and talk directly with a partner.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left column: Interactive Scope Estimator */}
          <div className="lg:col-span-6 bg-white border border-[#E4E4DE] rounded-xl p-6 md:p-8">
            <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[#E4E4DE]">
              <h3 className="font-display text-lg font-semibold text-[#121210]">
                Project Scope Estimator
              </h3>
              <span className="text-[13px] text-[#6E6E67]">
                Indicative USD range
              </span>
            </div>

            <div className="mt-6">
              <p className="text-[13px] font-medium text-[#575751] mb-3">
                What are we building?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ESTIMATOR_TYPES.map((option) => {
                  const active = selectedType === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => onChangeType(option.id)}
                      className={`text-left p-3.5 rounded-lg border transition-all duration-150 cursor-pointer ${
                        active
                          ? 'border-[#121210] bg-[#121210] text-white'
                          : 'border-[#E4E4DE] bg-[#F6F6F3] text-[#121210] hover:border-[#B5B5AB]'
                      }`}
                    >
                      <span className="block text-sm font-medium">
                        {option.label}
                      </span>
                      <span
                        className={`block mt-1 text-[12px] leading-[1.4] ${
                          active ? 'text-[#D4D4CC]' : 'text-[#6E6E67]'
                        }`}
                      >
                        {option.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-[13px] font-medium text-[#575751] mb-3">
                Project depth
              </p>
              <div className="grid grid-cols-3 gap-1 p-1 bg-[#EAEAE4] rounded-lg">
                {ESTIMATOR_SCOPES.map((scope) => {
                  const active = scopeId === scope.id;
                  return (
                    <button
                      key={scope.id}
                      type="button"
                      onClick={() => setScopeId(scope.id)}
                      className={`py-2 px-2 text-[13px] font-medium rounded-md transition-all whitespace-nowrap truncate cursor-pointer ${
                        active
                          ? 'bg-white text-[#121210] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                          : 'text-[#575751] hover:text-[#121210]'
                      }`}
                    >
                      {scope.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-[13px] font-medium text-[#575751] mb-3">
                Optional capabilities
              </p>
              <div className="space-y-2">
                {ESTIMATOR_ADDONS.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex items-center justify-between gap-4 px-3.5 py-2.5 rounded-lg border cursor-pointer transition-colors ${
                        checked
                          ? 'border-[#1D4ED8] bg-[#EFF6FF]/60'
                          : 'border-[#E4E4DE] hover:border-[#C7C7BE]'
                      }`}
                    >
                      <span className="flex items-center gap-3 text-[14px] text-[#121210]">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddon(addon.id)}
                          className="w-4 h-4 accent-[#1D4ED8] rounded"
                        />
                        <span>{addon.label}</span>
                      </span>
                      <span className="font-mono text-[12px] text-[#575751] tabular-nums whitespace-nowrap shrink-0">
                        +{formatCurrency(addon.cost)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 pt-6 border-t border-[#E4E4DE] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[12px] text-[#6E6E67]">Estimated investment</p>
                <p className="mt-1 font-display text-2xl md:text-[26px] font-semibold text-[#121210] tabular-nums">
                  {estimate.rangeText}
                </p>
              </div>
              <div className="sm:text-right">
                <p className="text-[12px] text-[#6E6E67]">Estimated timeline</p>
                <p className="mt-1 font-mono text-[15px] font-medium text-[#1D4ED8] tabular-nums">
                  {estimate.timelineText}
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Validated Inquiry Form */}
          <div className="lg:col-span-6 bg-white border border-[#E4E4DE] rounded-xl p-6 md:p-8">
            {submittedRef && submittedSummary ? (
              <div className="py-6 flex flex-col items-start">
                <div className="flex items-center gap-2.5 text-[#15803D]">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span className="text-sm font-medium">
                    Inquiry received · Ref {submittedRef}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold text-[#121210]">
                  Thanks, {submittedSummary.name}.
                </h3>

                <p className="mt-3 text-[15px] leading-[1.6] text-[#575751]">
                  We&rsquo;ve sent a copy of your brief to{' '}
                  <span className="font-medium text-[#121210]">
                    {submittedSummary.email}
                  </span>
                  . A technical partner will reply within one business day with
                  proposed call times and initial architecture thoughts.
                </p>

                <dl className="mt-6 w-full border-t border-b border-[#E4E4DE] py-4 space-y-2.5 text-[14px]">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6E6E67]">Selected scope</dt>
                    <dd className="font-medium text-[#121210] text-right">
                      {submittedSummary.projectLabel}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6E6E67]">Target range</dt>
                    <dd className="font-mono font-medium text-[#121210] tabular-nums text-right">
                      {submittedSummary.estimateRange}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6E6E67]">Expected cadence</dt>
                    <dd className="font-mono text-[#1D4ED8] tabular-nums text-right">
                      {submittedSummary.timeline}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 px-4 py-2.5 text-sm font-medium text-[#121210] border border-[#E4E4DE] hover:border-[#121210] rounded-md transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-5 border-b border-[#E4E4DE]">
                  <h3 className="font-display text-lg font-semibold text-[#121210]">
                    Send a Project Brief
                  </h3>
                  <p className="mt-1 text-[13px] text-[#6E6E67]">
                    {prefillNote
                      ? prefillNote
                      : `Attached estimate: ${estimate.typeLabel} · ${estimate.rangeText} (${estimate.timelineText})`}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-medium text-[#121210] mb-1.5"
                    >
                      Full name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Alex Mercer"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-3.5 py-2.5 text-[14px] text-[#121210] bg-[#F6F6F3] rounded-md border transition-colors focus:bg-white ${
                        errors.name
                          ? 'border-[#B91C1C]'
                          : 'border-[#E4E4DE] focus:border-[#121210]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[13px] font-medium text-[#121210] mb-1.5"
                    >
                      Work email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="alex@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-2.5 text-[14px] text-[#121210] bg-[#F6F6F3] rounded-md border transition-colors focus:bg-white ${
                        errors.email
                          ? 'border-[#B91C1C]'
                          : 'border-[#E4E4DE] focus:border-[#121210]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-[13px] font-medium text-[#121210] mb-1.5"
                  >
                    Company or organization <span className="text-[#6E6E67] font-normal">(optional)</span>
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Meridian Financial"
                    className="w-full px-3.5 py-2.5 text-[14px] text-[#121210] bg-[#F6F6F3] rounded-md border border-[#E4E4DE] focus:border-[#121210] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-brief"
                    className="block text-[13px] font-medium text-[#121210] mb-1.5"
                  >
                    Project goals &amp; target launch
                  </label>
                  <textarea
                    id="contact-brief"
                    rows={4}
                    value={brief}
                    onChange={(e) => {
                      setBrief(e.target.value);
                      if (errors.brief) setErrors((prev) => ({ ...prev, brief: undefined }));
                    }}
                    placeholder="Tell us what you’re building, key features, and any upcoming launch date..."
                    aria-invalid={Boolean(errors.brief)}
                    className={`w-full px-3.5 py-2.5 text-[14px] text-[#121210] bg-[#F6F6F3] rounded-md border transition-colors resize-y focus:bg-white ${
                      errors.brief
                        ? 'border-[#B91C1C]'
                        : 'border-[#E4E4DE] focus:border-[#121210]'
                    }`}
                  />
                  {errors.brief && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#B91C1C]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.brief}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[12px] text-[#6E6E67]">
                    Reply within 1 business day · anteekstudio@gmail.com
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#121210] hover:bg-[#1D4ED8] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Send Inquiry</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
