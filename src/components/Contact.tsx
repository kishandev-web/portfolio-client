import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2, AlertCircle, Info, Loader2, MapPin } from 'lucide-react';
import { Reveal } from './Reveal';
import { SocialLink } from './SocialAction';
import { profileConfig } from '../config/profile';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormStatus {
  kind: 'idle' | 'submitting' | 'success' | 'preview' | 'error';
  message: string;
}

const initialValues: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const apiBaseUrl = import.meta.env.VITE_API_URL ? String(import.meta.env.VITE_API_URL).replace(/\/$/, '') : '';

export const Contact = () => {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<FormStatus>({ kind: 'idle', message: '' });

  const validateClient = (): boolean => {
    const errors: Partial<Record<keyof FormValues, string>> = {};
    if (values.name.trim().length < 2) {
      errors.name = 'Please enter at least 2 characters for your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 3) {
      errors.subject = 'Please enter a subject of at least 3 characters.';
    }
    if (values.message.trim().length < 10) {
      errors.message = 'Please include at least 10 characters in your message.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateClient()) return;

    setStatus({ kind: 'submitting', message: '' });

    try {
      const response = await fetch(`${apiBaseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data?.errors && typeof data.errors === 'object') {
          setFieldErrors(data.errors);
        }
        setStatus({
          kind: 'error',
          message:
            data?.message || 'Unable to send your message right now. Please check your details and try again.',
        });
        return;
      }

      if (data?.mode === 'preview') {
        setStatus({
          kind: 'preview',
          message:
            data?.message ||
            'Your message was validated and logged by the backend API (configure SMTP credentials in server/.env for live email delivery).',
        });
      } else {
        setStatus({
          kind: 'success',
          message:
            data?.message || "Thank you for reaching out. Your message has been sent and I'll reply soon.",
        });
      }

      setValues(initialValues);
      setFieldErrors({});
    } catch {
      setStatus({
        kind: 'error',
        message:
          'Could not reach the backend API. Make sure the Node.js server is running on port 5000 and try again.',
      });
    }
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-md bg-obsidian-700/60 border px-4 py-3 text-sm text-bone placeholder:text-bone-subtle/80 focus:outline-none transition-colors ${
      hasError
        ? 'border-red-500/70 focus:border-red-500'
        : 'border-hairline focus:border-emeraldSignal/70 hover:border-hairlineStrong focus:bg-obsidian-800'
    }`;

  return (
    <section
      id="contact"
      className="relative py-24 lg:py-32 border-t border-hairline bg-obsidian-850"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Contact Info */}
          <Reveal className="lg:col-span-5 min-w-0 space-y-8">
            <div className="space-y-4">
              <p className="section-index">06 / Contact</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-bone leading-[1.12]">
                Have a project in mind? Let&apos;s build something{' '}
                <span className="font-editorial text-emeraldSignal font-normal tracking-normal text-[1.1em]">
                  great
                </span>{' '}
                together.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-bone-muted">
                Whether you&apos;re hiring a full-stack / MERN software engineer, planning a new web
                application, or looking to discuss API &amp; payment integrations, feel free to send
                a message.
              </p>
            </div>

            <div className="border-t border-hairline">
              <SocialLink kind="email" variant="row" />
              <SocialLink kind="linkedin" variant="row" />
              <SocialLink kind="github" variant="row" />
              <div className="flex items-center gap-3.5 py-4 border-b border-hairline">
                <div className="w-9 h-9 rounded-md border border-hairline bg-obsidian-800 flex items-center justify-center text-bone-muted shrink-0">
                  <MapPin className="w-4 h-4 text-brass" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono uppercase tracking-[0.14em] text-bone-subtle">
                    Job Location
                  </p>
                  <p className="text-sm text-bone mt-0.5 break-words">{profileConfig.location}</p>
                </div>
              </div>
            </div>

            <p className="font-mono text-[11px] text-bone-subtle leading-relaxed">
              Form submissions are validated server-side via Express, Zod, and Nodemailer with
              rate limiting enabled.
            </p>
          </Reveal>

          {/* Right Form Panel */}
          <Reveal delay={0.08} className="lg:col-span-7 min-w-0">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-panel rounded-xl p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-hairline">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-bone-subtle">
                  Send a Message
                </span>
                <span className="font-mono text-[10px] text-emeraldSignal">
                  POST /api/contact
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-[0.12em] text-bone-muted mb-2">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your name"
                    className={inputClass(Boolean(fieldErrors.name))}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                  />
                  {fieldErrors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-[0.12em] text-bone-muted mb-2">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@company.com"
                    className={inputClass(Boolean(fieldErrors.email))}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                  />
                  {fieldErrors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-mono uppercase tracking-[0.12em] text-bone-muted mb-2">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Role opportunity, project inquiry, or technical discussion"
                  className={inputClass(Boolean(fieldErrors.subject))}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={fieldErrors.subject ? 'contact-subject-error' : undefined}
                />
                {fieldErrors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-[0.12em] text-bone-muted mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tell me a bit about the project, timeline, or role..."
                  className={`${inputClass(Boolean(fieldErrors.message))} resize-y min-h-[130px]`}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                />
                {fieldErrors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {status.kind === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-md border border-emeraldSignal/30 bg-emeraldSignal/[0.07] px-4 py-3 text-sm text-emeraldSignal"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.kind === 'preview' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-md border border-brass/30 bg-brass/[0.07] px-4 py-3 text-sm text-brass"
                >
                  <Info className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.kind === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-md border border-red-500/30 bg-red-500/[0.08] px-4 py-3 text-sm text-red-700 dark:text-red-300"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-bone-subtle">
                  Protected with rate limiting and strict server-side validation.
                </p>
                <button
                  type="submit"
                  disabled={status.kind === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-bone text-obsidian font-medium text-sm hover:bg-emeraldSignal hover:text-white dark:hover:text-obsidian disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-sm"
                >
                  {status.kind === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
