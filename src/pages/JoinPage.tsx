import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Loader2,
  Upload,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { getMemberCategories } from '../data/members';
import {
  submitMembershipApplication,
  type MembershipApplicationPayload,
  type MembershipSubmissionResult,
} from '../services/membershipService';

type FieldErrors = Partial<Record<keyof MembershipApplicationPayload, string>>;

const initialPayload: MembershipApplicationPayload = {
  fullName: '',
  mobileNumber: '',
  email: '',
  businessName: '',
  businessCategory: '',
  businessAge: '',
  officeAddress: '',
  businessRegistrationNumber: '',
  websiteUrl: '',
  socialMediaLinks: '',
  businessDescription: '',
  businessLogoName: '',
  dateOfBirth: '',
  anniversary: '',
  otherNetworkingGroup: '',
  guidelinesAccepted: false,
};

const businessAgeOptions = [
  'Less than 1 Year',
  '1 – 3 Years',
  '3 – 5 Years',
  '5 – 10 Years',
  '10+ Years',
];

function validateApplication(data: MembershipApplicationPayload): FieldErrors {
  const errors: FieldErrors = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Full name is required.';
  }

  const digits = data.mobileNumber.replace(/[^\d]/g, '');
  if (!digits || digits.length < 10 || digits.length > 13) {
    errors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!data.businessName.trim()) {
    errors.businessName = 'Business name is required.';
  }

  if (!data.businessCategory.trim()) {
    errors.businessCategory = 'Please select or enter your business category.';
  }

  if (!data.businessAge) {
    errors.businessAge = 'Please select your business age.';
  }

  if (!data.officeAddress.trim() || data.officeAddress.trim().length < 5) {
    errors.officeAddress = 'Office or business address is required.';
  }

  if (data.websiteUrl.trim()) {
    try {
      const candidate = data.websiteUrl.trim().startsWith('http')
        ? data.websiteUrl.trim()
        : `https://${data.websiteUrl.trim()}`;
      new URL(candidate);
    } catch {
      errors.websiteUrl = 'Please enter a valid website URL (e.g. https://example.com).';
    }
  }

  if (!data.otherNetworkingGroup) {
    errors.otherNetworkingGroup = 'Please select Yes or No.';
  }

  if (!data.guidelinesAccepted) {
    errors.guidelinesAccepted = 'Please confirm the acknowledgment above to continue.';
  }

  return errors;
}

export function JoinPage() {
  const [form, setForm] = useState<MembershipApplicationPayload>(initialPayload);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [logoFileSize, setLogoFileSize] = useState<string>('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');
  const [submitError, setSubmitError] = useState<string>('');
  const [result, setResult] = useState<MembershipSubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  usePageMeta({
    title: 'Join JLF — Membership Application | Jhunjhunu Leaders Forum',
    description:
      'Apply to express your interest in joining Jhunjhunu Leaders Forum (JLF), a community of business owners and entrepreneurs in Jhunjhunu, Rajasthan.',
  });

  const existingCategories = getMemberCategories();

  const updateField = <K extends keyof MembershipApplicationPayload>(
    key: K,
    value: MembershipApplicationPayload[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      updateField('businessLogoName', '');
      setLogoFileSize('');
      return;
    }
    updateField('businessLogoName', file.name);
    const kb = Math.max(1, Math.round(file.size / 1024));
    setLogoFileSize(`${kb} KB`);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateApplication(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorKey = Object.keys(validationErrors)[0];
      const targetEl = document.getElementById(`field-${firstErrorKey}`);
      targetEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setStatus('submitting');
    setSubmitError('');

    try {
      const response = await submitMembershipApplication(form);
      setResult(response);
      setStatus('done');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setStatus('error');
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to process the application. Please try again.'
      );
    }
  };

  const handleCopySummary = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.formattedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[#F2EFE9] pb-20 md:pb-16">
      {/* Header */}
      <section className="border-b border-[#E2DDD3] bg-[#14191F] py-14 text-[#FAF8F4] sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4A853]">
                Membership Application
              </span>
              <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#FAF8F4] sm:text-4xl lg:text-5xl">
                Join Jhunjhunu Leaders Forum
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B6BEC7] sm:text-base">
                Complete the application below to express your interest in becoming a member of
                JLF. Our leadership team reviews all inquiries personally.
              </p>
            </div>
            <div className="shrink-0 border border-[#B8862D]/50 bg-[#FAF8F4] px-3.5 py-2">
              <img
                src="/images/jlf-logo.png"
                alt="Jhunjhunu Leaders Forum logo"
                className="h-12 w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-4xl px-4 sm:px-6 lg:px-8">
        {status === 'done' && result ? (
          <div className="border border-[#E2DDD3] bg-white p-7 shadow-sm sm:p-10">
            {result.mode === 'api' ? (
              <>
                <div className="flex h-12 w-12 items-center justify-center bg-[#1B3B36] text-[#FAF8F4]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h2 className="mt-5 font-serif text-2xl font-semibold text-[#14191F] sm:text-3xl">
                  Application Submitted
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#525B66]">
                  Your membership application has been sent to Jhunjhunu Leaders Forum for review.
                </p>
              </>
            ) : (
              <>
                <div className="flex h-12 w-12 items-center justify-center border border-[#B8862D] bg-[#F2EFE9] text-[#8A631E]">
                  <Info className="h-6 w-6" />
                </div>
                <h2 className="mt-5 font-serif text-2xl font-semibold text-[#14191F] sm:text-3xl">
                  Application Validated — Server Storage Not Connected
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#525B66]">
                  All required fields have been validated and formatted below. Because an online
                  application backend is not yet connected to this website, your form has{' '}
                  <strong className="font-semibold text-[#14191F]">
                    not been automatically transmitted or stored
                  </strong>{' '}
                  on a JLF server.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#525B66]">
                  Please copy your formatted application summary below and share it with the JLF
                  team via the Contact Us page or directly with JLF leadership.
                </p>
              </>
            )}

            <div className="mt-6 border border-[#E2DDD3] bg-[#FAF8F4] p-5">
              <div className="flex items-center justify-between gap-3 border-b border-[#E2DDD3] pb-3">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8A631E]">
                  Application Summary ({result.referenceId})
                </span>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 border border-[#E2DDD3] bg-white px-3 py-1.5 text-xs font-semibold text-[#14191F] transition-colors hover:border-[#B8862D]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1B3B36]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Summary</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-3 overflow-x-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#14191F]">
                {result.formattedSummary}
              </pre>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center bg-[#14191F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] transition-colors hover:bg-[#1B3B36]"
              >
                Contact JLF Team
              </Link>
              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setResult(null);
                  setForm(initialPayload);
                  setLogoFileSize('');
                }}
                className="inline-flex items-center justify-center border border-[#14191F]/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#14191F] transition-colors hover:border-[#B8862D]"
              >
                Edit / Start New Form
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-8">
            {status === 'error' && submitError && (
              <div
                role="alert"
                className="flex items-start gap-3 border border-red-300 bg-red-50 p-4 text-sm text-red-900"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                <span>{submitError}</span>
              </div>
            )}

            {/* SECTION A — APPLICANT DETAILS */}
            <section className="border border-[#E2DDD3] bg-white p-6 shadow-[0_4px_20px_rgba(20,25,31,0.03)] sm:p-9">
              <div className="border-b border-[#E2DDD3] pb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A631E]">
                  Section A
                </span>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#14191F]">
                  Applicant Details
                </h2>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2" id="field-fullName">
                  <label
                    htmlFor="join-fullName"
                    className="block text-sm font-semibold text-[#14191F]"
                  >
                    Full Name <span className="text-[#8A631E]">*</span>
                  </label>
                  <input
                    id="join-fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`mt-2 w-full border bg-[#FAF8F4]/60 px-4 py-3.5 text-sm text-[#14191F] placeholder:text-[#8C95A0] focus:bg-white focus:outline-none ${
                      errors.fullName
                        ? 'border-red-600 focus:border-red-700'
                        : 'border-[#E2DDD3] focus:border-[#B8862D]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                  )}
                </div>

                <div id="field-mobileNumber">
                  <label
                    htmlFor="join-mobileNumber"
                    className="block text-sm font-semibold text-[#14191F]"
                  >
                    Mobile Number <span className="text-[#8A631E]">*</span>
                  </label>
                  <input
                    id="join-mobileNumber"
                    type="tel"
                    required
                    value={form.mobileNumber}
                    onChange={(e) => updateField('mobileNumber', e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    aria-invalid={Boolean(errors.mobileNumber)}
                    className={`mt-2 w-full border bg-[#FAF8F4]/60 px-4 py-3.5 text-sm text-[#14191F] placeholder:text-[#8C95A0] focus:bg-white focus:outline-none ${
                      errors.mobileNumber
                        ? 'border-red-600 focus:border-red-700'
                        : 'border-[#E2DDD3] focus:border-[#B8862D]'
                    }`}
                  />
                  {errors.mobileNumber && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.mobileNumber}</p>
                  )}
                </div>

                <div id="field-email">
                  <label
                    htmlFor="join-email"
                    className="block text-sm font-semibold text-[#14191F]"
                  >
                    Email Address <span className="text-[#8A631E]">*</span>
                  </label>
                  <input
                    id="join-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@yourbusiness.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-2 w-full border bg-[#FAF8F4]/60 px-4 py-3.5 text-sm text-[#14191F] placeholder:text-[#8C95A0] focus:bg-white focus:outline-none ${
                      errors.email
                        ? 'border-red-600 focus:border-red-700'
                        : 'border-[#E2DDD3] focus:border-[#B8862D]'
                    }`}
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>}
                </div>
              </div>
            </section>

            {/* SECTION B — BUSINESS PROFILE */}
            <section className="border border-[#E2DDD3] bg-white p-6 shadow-[0_4px_20px_rgba(20,25,31,0.03)] sm:p-9">
              <div className="border-b border-[#E2DDD3] pb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A631E]">
                  Section B
                </span>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#14191F]">
                  Business Profile
                </h2>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div id="field-businessName">
                  <label
                    htmlFor="join-businessName"
                    className="block text-sm font-semibold text-[#14191F]"
                  >
                    Business Name <span className="text-[#8A631E]">*</span>
                  </label>
                  <input
                    id="join-businessName"
                    type="text"
                    required
                    value={form.businessName}
                    onChange={(e) => updateField('businessName', e.target.value)}
                    placeholder="Registered or brand name"
                    aria-invalid={Boolean(errors.businessName)}
                    className={`mt-2 w-full border bg-[#FAF8F4]/60 px-4 py-3.5 text-sm text-[#14191F] placeholder:text-[#8C95A0] focus:bg-white focus:outline-none ${
                      errors.businessName
                        ? 'border-red-600 focus:border-red-700'
                        : 'border-[#E2DDD3] focus:border-[#B8862D]'
                    }`}
                  />
                  {errors.businessName && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.businessName}</p>
                  )}
                </div>

                <div id="field-businessCategory">
                  <label
                    htmlFor="join-businessCategory"
                    className="block text-sm font-semibold text-[#14191F]"
                  >
                    Business Category / Industry <span className="text-[#8A631E]">*</span>
                  </label>
                  <input
                    id="join-businessCategory"
                    type="text"
                    list="jlf-category-suggestions"
                    required
                    value={form.businessCategory}
                    onChange={(e) => updateField('businessCategory', e.target.value)}
                    placeholder="Select or type your industry"
                    aria-invalid={Boolean(errors.businessCategory)}
                    className={`mt-2 w-full border bg-[#FAF8F4]/60 px-4 py-3.5 text-sm text-[#14191F] placeholder:text-[#8C95A0] focus:bg-white focus:outline-none ${
                      errors.businessCategory
                        ? 'border-red-600 focus:border-red-700'
                        : 'border-[#E2DDD3] focus:border-[#B8862D]'
                    }`}
                  />
                  <datalist id="jlf-category-suggestions">
                    {existingCategories.map((cat) => (
                      <option key={cat} value={cat} />
                    ))}
                  </datalist>
                  {errors.businessCategory && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.businessCategory}</p>
                  )}
                </div>

                <div id="field-businessAge">
                  <label
                    htmlFor="join-businessAge"
                    className="block text-sm font-semibold text-[#14191F]"
                  >
                    Business Age <span className="text-[#8A631E]">*</span>
                  </label>
                  <select
                    id="join-businessAge"
                    required
                    value={form.businessAge}
                    onChange={(e) => updateField('businessAge', e.target.value)}
                    aria-invalid={Boolean(errors.businessAge)}
                    className={`mt-2 w-full border bg-[#FAF8F4]/60 px-4 py-3.5 text-sm text-[#14191F] focus:bg-white focus:outline-none ${
                      errors.businessAge
                        ? 'border-red-600 focus:border-red-700'
                        : 'border-[#E2DDD3] focus:border-[#B8862D]'
                    }`}
                  >
                    <option value="">Select business age</option>
                    {businessAgeOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.businessAge && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.businessAge}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="join-regNumber"
                    className="block text-sm font-semibold text-[#14191F]"
                  >
                    Business Registration Number{' '}
                    <span className="text-xs font-normal text-[#525B66]">(Optional)</span>
                  </label>
                  <input
                    id="join-regNumber"
                    type="text"
                    value={form.businessRegistrationNumber}
                    onChange={(e) => updateField('businessRegistrationNumber', e.target.value)}
                    placeholder="GSTIN / Udyam / Registration No."
                    className="mt-2 w-full border border-[#E2DDD3] bg-[#FAF8F4]/60 px-4 py-3.5 text-sm text-[#14191F] placeholder:text-[#8C95A0] focus:border-[#B8862D] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2" id="field-officeAddress">
                  <label
                    htmlFor="join-officeAddress"
                    className="block text-sm font-semibold text-[#14191F]"
                  >
                    Office / Business Address <span className="text-[#8A631E]">*</span>
                  </label>
                  <textarea
                    id="join-officeAddress"
                    rows={2}
                    required
                    value={form.officeAddress}
                    onChange={(e) => updateField('officeAddress', e.target.value)}
                    placeholder="Shop / office address in Jhunjhunu or surrounding area"
                    aria-invalid={Boolean(errors.officeAddress)}
                    className={`mt-2 w-full border bg-[#FAF8F4]/60 px-4 py-3 text-sm text-[#14191F] placeholder:text-[#8C95A0] focus:bg-white focus:outline-none ${
                      errors.officeAddress
                        ? 'border-red-600 focus:border-red-700'
                        : 'border-[#E2DDD3] focus:border-[#B8862D]'
                    }`}
                  />
                  {errors.officeAddress && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.officeAddress}</p>
                  )}
                </div>

                <div id="field-websiteUrl">
                  <label
                    htmlFor="join-websiteUrl"
                    className="block text-sm font-semibold text-[#14191F]"
                  >
                    Website URL{' '}
                    <span className="text-xs font-normal text-[#525B66]">(Optional)</span>
                  </label>
                  <input
                    id="join-websiteUrl"
                    type="url"
                    value={form.websiteUrl}
                    onChange={(e) => updateField('websiteUrl', e.target.value)}
                    placeholder="https://yourbusiness.com"
                    aria-invalid={Boolean(errors.websiteUrl)}
                    className={`mt-2 w-full border bg-[#FAF8F4]/60 px-4 py-3.5 text-sm text-[#14191F] placeholder:text-[#8C95A0] focus:bg-white focus:outline-none ${
                      errors.websiteUrl
                        ? 'border-red-600 focus:border-red-700'
                        : 'border-[#E2DDD3] focus:border-[#B8862D]'
                    }`}
                  />
                  {errors.websiteUrl && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.websiteUrl}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="join-socialLinks"
                    className="block text-sm font-semibold text-[#14191F]"
                  >
                    Social Media Links{' '}
                    <span className="text-xs font-normal text-[#525B66]">(Optional)</span>
                  </label>
                  <input
                    id="join-socialLinks"
                    type="text"
                    value={form.socialMediaLinks}
                    onChange={(e) => updateField('socialMediaLinks', e.target.value)}
                    placeholder="Instagram, LinkedIn, or Facebook handle/URL"
                    className="mt-2 w-full border border-[#E2DDD3] bg-[#FAF8F4]/60 px-4 py-3.5 text-sm text-[#14191F] placeholder:text-[#8C95A0] focus:border-[#B8862D] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="join-businessDescription"
                    className="block text-sm font-semibold text-[#14191F]"
                  >
                    Short Business Description{' '}
                    <span className="text-xs font-normal text-[#525B66]">(Optional)</span>
                  </label>
                  <textarea
                    id="join-businessDescription"
                    rows={3}
                    value={form.businessDescription}
                    onChange={(e) => updateField('businessDescription', e.target.value)}
                    placeholder="Briefly describe your core products, services, and customers"
                    className="mt-2 w-full border border-[#E2DDD3] bg-[#FAF8F4]/60 px-4 py-3 text-sm text-[#14191F] placeholder:text-[#8C95A0] focus:border-[#B8862D] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="join-businessLogo"
                    className="block text-sm font-semibold text-[#14191F]"
                  >
                    Business Logo{' '}
                    <span className="text-xs font-normal text-[#525B66]">(Optional)</span>
                  </label>
                  <label
                    htmlFor="join-businessLogo"
                    className="mt-2 flex cursor-pointer items-center justify-between gap-4 border border-dashed border-[#B8862D]/60 bg-[#FAF8F4] px-4 py-4 transition-colors hover:border-[#B8862D]"
                  >
                    <div className="flex items-center gap-3">
                      <Upload className="h-5 w-5 text-[#B8862D]" />
                      <span className="text-sm text-[#525B66]">
                        {form.businessLogoName
                          ? `${form.businessLogoName} (${logoFileSize})`
                          : 'Choose PNG, JPG, or SVG logo file'}
                      </span>
                    </div>
                    <span className="border border-[#E2DDD3] bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#14191F]">
                      Browse
                    </span>
                    <input
                      id="join-businessLogo"
                      type="file"
                      accept="image/*"
                      onChange={handleLogoChange}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>
            </section>

            {/* SECTION C — IMPORTANT DATES */}
            <section className="border border-[#E2DDD3] bg-white p-6 shadow-[0_4px_20px_rgba(20,25,31,0.03)] sm:p-9">
              <div className="border-b border-[#E2DDD3] pb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A631E]">
                  Section C
                </span>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#14191F]">
                  Important Dates
                </h2>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="join-dob"
                    className="block text-sm font-semibold text-[#14191F]"
                  >
                    Date of Birth
                  </label>
                  <input
                    id="join-dob"
                    type="date"
                    value={form.dateOfBirth}
                    onChange={(e) => updateField('dateOfBirth', e.target.value)}
                    className="mt-2 w-full border border-[#E2DDD3] bg-[#FAF8F4]/60 px-4 py-3.5 text-sm text-[#14191F] focus:border-[#B8862D] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="join-anniversary"
                    className="block text-sm font-semibold text-[#14191F]"
                  >
                    Anniversary{' '}
                    <span className="text-xs font-normal text-[#525B66]">(Optional)</span>
                  </label>
                  <input
                    id="join-anniversary"
                    type="date"
                    value={form.anniversary}
                    onChange={(e) => updateField('anniversary', e.target.value)}
                    className="mt-2 w-full border border-[#E2DDD3] bg-[#FAF8F4]/60 px-4 py-3.5 text-sm text-[#14191F] focus:border-[#B8862D] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </section>

            {/* SECTION D — NETWORKING INFORMATION */}
            <section
              id="field-otherNetworkingGroup"
              className="border border-[#E2DDD3] bg-white p-6 shadow-[0_4px_20px_rgba(20,25,31,0.03)] sm:p-9"
            >
              <div className="border-b border-[#E2DDD3] pb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A631E]">
                  Section D
                </span>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#14191F]">
                  Networking Information
                </h2>
              </div>

              <fieldset className="mt-6">
                <legend className="text-sm font-semibold text-[#14191F]">
                  Are you currently a member of any other referral-based business networking group?{' '}
                  <span className="text-[#8A631E]">*</span>
                </legend>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:gap-5">
                  {(['Yes', 'No'] as const).map((option) => {
                    const selected = form.otherNetworkingGroup === option;
                    return (
                      <label
                        key={option}
                        className={`flex cursor-pointer items-center gap-3 border px-5 py-3.5 text-sm font-medium transition-colors sm:min-w-[140px] ${
                          selected
                            ? 'border-[#14191F] bg-[#14191F] text-[#FAF8F4]'
                            : 'border-[#E2DDD3] bg-[#FAF8F4]/60 text-[#14191F] hover:border-[#B8862D]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="otherNetworkingGroup"
                          value={option}
                          checked={selected}
                          onChange={() => updateField('otherNetworkingGroup', option)}
                          className="h-4 w-4 accent-[#B8862D]"
                        />
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.otherNetworkingGroup && (
                  <p className="mt-2 text-xs text-red-700">{errors.otherNetworkingGroup}</p>
                )}
              </fieldset>
            </section>

            {/* SECTION E — MEMBERSHIP GUIDELINES & AGREEMENT */}
            <section
              id="field-guidelinesAccepted"
              className="border border-[#E2DDD3] bg-white p-6 shadow-[0_4px_20px_rgba(20,25,31,0.03)] sm:p-9"
            >
              <div className="border-b border-[#E2DDD3] pb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A631E]">
                  Section E
                </span>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#14191F]">
                  Membership Guidelines &amp; Agreement
                </h2>
              </div>

              <p className="mt-5 border-l-2 border-[#B8862D] bg-[#FAF8F4] p-4 text-sm leading-relaxed text-[#525B66]">
                By submitting this application, you express your interest in becoming a member of
                Jhunjhunu Leaders Forum. Your application will be reviewed by the JLF team, who may
                contact you for further information or discussion.
              </p>

              <label className="mt-5 flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={form.guidelinesAccepted}
                  onChange={(e) => updateField('guidelinesAccepted', e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#14191F]"
                />
                <span className="text-sm leading-relaxed text-[#14191F]">
                  I confirm that the information provided above is accurate and understand that
                  submitting this application does not automatically guarantee membership.{' '}
                  <span className="text-[#8A631E]">*</span>
                </span>
              </label>
              {errors.guidelinesAccepted && (
                <p className="mt-2 text-xs text-red-700">{errors.guidelinesAccepted}</p>
              )}

              <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#E2DDD3] pt-6 sm:flex-row sm:items-center">
                <p className="text-xs text-[#525B66]">
                  Need assistance?{' '}
                  <Link to="/contact" className="font-semibold text-[#8A631E] hover:underline">
                    Contact JLF
                  </Link>
                </p>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#14191F] px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] transition-colors hover:bg-[#1B3B36] disabled:opacity-70 sm:w-auto"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <span>Submit Application</span>
                  )}
                </button>
              </div>
            </section>
          </form>
        )}
      </div>
    </div>
  );
}
