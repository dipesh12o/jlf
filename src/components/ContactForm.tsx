import { useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import { submitContactInquiry, type ContactSubmissionResult } from '../services/contactService';

interface FormValues {
  name: string;
  phone: string;
  email: string;
  businessName: string;
  message: string;
  websiteHoneypot: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: '',
  phone: '',
  email: '',
  businessName: '',
  message: '',
  websiteHoneypot: '',
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const digits = values.phone.replace(/[^\d]/g, '');
  if (!digits || digits.length < 10 || digits.length > 13) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.message.trim() || values.message.trim().length < 15) {
    errors.message = 'Please share a brief message (at least 15 characters).';
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState<string>('');
  const [result, setResult] = useState<ContactSubmissionResult | null>(null);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    setServerError('');

    try {
      const response = await submitContactInquiry(values);
      setResult(response);
      setStatus('success');
      setValues(initialValues);
      setErrors({});
    } catch (err) {
      setStatus('error');
      setServerError(
        err instanceof Error
          ? err.message
          : 'Something went wrong while sending your message. Please try again.'
      );
    }
  };

  if (status === 'success' && result) {
    return (
      <div
        role="status"
        className="border border-[#1B3B36]/30 bg-[#FAF8F4] p-8 sm:p-10"
      >
        <div className="flex h-12 w-12 items-center justify-center bg-[#1B3B36] text-[#FAF8F4]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-5 font-serif text-2xl font-semibold text-[#14191F]">
          Inquiry Received
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#525B66]">{result.message}</p>
        <p className="mt-4 inline-block border border-[#E2DDD3] bg-[#F2EFE9] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#14191F]">
          Reference ID: {result.referenceId}
        </p>

        <div className="mt-7">
          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              setResult(null);
            }}
            className="border border-[#14191F] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#14191F] transition-colors hover:bg-[#14191F] hover:text-[#FAF8F4]"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#E2DDD3] bg-[#FAF8F4] p-6 sm:p-8 lg:p-10"
    >
      <div className="border-b border-[#E2DDD3] pb-5">
        <h2 className="font-serif text-2xl font-semibold text-[#14191F]">Send an Inquiry</h2>
        <p className="mt-1.5 text-sm text-[#525B66]">
          Fields marked with <span className="text-[#8A631E]">*</span> are required.
        </p>
      </div>

      {status === 'error' && serverError && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 border border-red-300 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Honeypot field for spam protection */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.websiteHoneypot}
          onChange={(e) => handleChange('websiteHoneypot', e.target.value)}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#14191F]"
          >
            Full Name <span className="text-[#8A631E]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={values.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'error-name' : undefined}
            className={`mt-2 w-full border bg-white px-4 py-3 text-sm text-[#14191F] placeholder:text-[#8C95A0] focus:outline-none ${
              errors.name
                ? 'border-red-600 focus:border-red-700'
                : 'border-[#E2DDD3] focus:border-[#B8862D]'
            }`}
          />
          {errors.name && (
            <p id="error-name" className="mt-1.5 text-xs text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#14191F]"
          >
            Phone Number <span className="text-[#8A631E]">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+91 98XXXXXXXX"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'error-phone' : undefined}
            className={`mt-2 w-full border bg-white px-4 py-3 text-sm text-[#14191F] placeholder:text-[#8C95A0] focus:outline-none ${
              errors.phone
                ? 'border-red-600 focus:border-red-700'
                : 'border-[#E2DDD3] focus:border-[#B8862D]'
            }`}
          />
          {errors.phone && (
            <p id="error-phone" className="mt-1.5 text-xs text-red-700">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#14191F]"
          >
            Email Address <span className="text-[#8A631E]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="you@business.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            className={`mt-2 w-full border bg-white px-4 py-3 text-sm text-[#14191F] placeholder:text-[#8C95A0] focus:outline-none ${
              errors.email
                ? 'border-red-600 focus:border-red-700'
                : 'border-[#E2DDD3] focus:border-[#B8862D]'
            }`}
          />
          {errors.email && (
            <p id="error-email" className="mt-1.5 text-xs text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-business"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#14191F]"
          >
            Business Name
          </label>
          <input
            id="contact-business"
            name="businessName"
            type="text"
            value={values.businessName}
            onChange={(e) => handleChange('businessName', e.target.value)}
            placeholder="Your enterprise or brand"
            className="mt-2 w-full border border-[#E2DDD3] bg-white px-4 py-3 text-sm text-[#14191F] placeholder:text-[#8C95A0] focus:border-[#B8862D] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#14191F]"
        >
          Message <span className="text-[#8A631E]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder="Share how we can assist you—membership interest, collaboration, or connecting with a JLF member."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'error-message' : undefined}
          className={`mt-2 w-full border bg-white px-4 py-3 text-sm text-[#14191F] placeholder:text-[#8C95A0] focus:outline-none ${
            errors.message
              ? 'border-red-600 focus:border-red-700'
              : 'border-[#E2DDD3] focus:border-[#B8862D]'
          }`}
        />
        {errors.message && (
          <p id="error-message" className="mt-1.5 text-xs text-red-700">
            {errors.message}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-[#525B66]">
          Your details are handled confidentially by the JLF team.
        </p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex w-full items-center justify-center gap-2 bg-[#14191F] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] transition-colors hover:bg-[#1B3B36] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Submit Inquiry</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
