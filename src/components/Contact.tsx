import React, { useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { DEVELOPER_INFO } from '../data/portfolio';

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedPayload, setValidatedPayload] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    } else if (form.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!form.message.trim()) {
      nextErrors.message = 'Please enter a project message.';
    } else if (form.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (
    field: keyof FormValues,
    value: string
  ) => {
    const updated = { ...values, [field]: value };
    setValues(updated);
    if (errors[field]) {
      const nextErrors = validate(updated);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
    if (validatedPayload) {
      setValidatedPayload(null);
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setValidatedPayload(null);
      return;
    }

    // Integration-ready form payload: no fake server dispatch is simulated.
    setValidatedPayload({
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    });
    setCopied(false);
  };

  const handleCopyInquiry = async () => {
    if (!validatedPayload) return;
    const formatted = `Name: ${validatedPayload.name}\nEmail: ${validatedPayload.email}\n\nMessage:\n${validatedPayload.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-neutral-900/10 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Editorial Prompt */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-neutral-500 dark:text-neutral-400 mb-3">
              05 · Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-neutral-950 dark:text-white text-balance">
              Let&apos;s Create Something Great.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
              Have an idea for a website or a creative digital project? Let&apos;s connect and bring it to life.
            </p>

            <div className="mt-8 pt-6 border-t border-neutral-900/10 dark:border-white/10 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-neutral-500 dark:text-neutral-400">Developer</span>
                <span className="font-medium text-neutral-950 dark:text-white">
                  {DEVELOPER_INFO.fullName}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-neutral-500 dark:text-neutral-400">Discipline</span>
                <span className="font-medium text-neutral-950 dark:text-white">
                  {DEVELOPER_INFO.role}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-neutral-500 dark:text-neutral-400">Status</span>
                <span className="font-medium text-neutral-950 dark:text-white">
                  {DEVELOPER_INFO.availabilityLabel}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Integration-Ready Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium tracking-wide uppercase text-neutral-700 dark:text-neutral-300 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your full name"
                    className={`w-full px-4 py-3 rounded-xl text-sm bg-white/70 dark:bg-white/[0.04] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-white ${
                      errors.name
                        ? 'border-red-600 dark:border-red-400'
                        : 'border-neutral-900/12 dark:border-white/12 focus:border-neutral-900/35 dark:focus:border-white/35'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-700 dark:text-red-400 flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium tracking-wide uppercase text-neutral-700 dark:text-neutral-300 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={`w-full px-4 py-3 rounded-xl text-sm bg-white/70 dark:bg-white/[0.04] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-white ${
                      errors.email
                        ? 'border-red-600 dark:border-red-400'
                        : 'border-neutral-900/12 dark:border-white/12 focus:border-neutral-900/35 dark:focus:border-white/35'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-700 dark:text-red-400 flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium tracking-wide uppercase text-neutral-700 dark:text-neutral-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Tell me about your project idea, timeline, or goals..."
                  className={`w-full px-4 py-3 rounded-xl text-sm bg-white/70 dark:bg-white/[0.04] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 border transition-colors resize-y focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-white ${
                    errors.message
                      ? 'border-red-600 dark:border-red-400'
                      : 'border-neutral-900/12 dark:border-white/12 focus:border-neutral-900/35 dark:focus:border-white/35'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-700 dark:text-red-400 flex items-center gap-1.5"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-medium whitespace-nowrap shrink-0 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-white"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>

                <span className="text-xs text-neutral-500 dark:text-neutral-400">
                  Validated client-side · Ready for API endpoint integration
                </span>
              </div>

              {/* Honest Validation / Integration-Ready Feedback */}
              {validatedPayload && (
                <div
                  role="status"
                  className="mt-4 p-4 rounded-xl border border-emerald-700/25 dark:border-emerald-400/25 bg-emerald-50/70 dark:bg-emerald-950/25 text-neutral-900 dark:text-neutral-100 space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-xs sm:text-sm leading-relaxed">
                      <p className="font-semibold">
                        Message validated and ready to send.
                      </p>
                      <p className="mt-1 text-neutral-600 dark:text-neutral-300">
                        No backend mail server is connected to this static portfolio yet, so your message was not transmitted automatically. Connect an email endpoint (such as Formspree or a custom API) to deliver submissions, or copy your formatted inquiry below.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyInquiry}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-neutral-900/15 dark:border-white/15 bg-white/80 dark:bg-white/10 text-xs font-medium hover:bg-white dark:hover:bg-white/15 transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copied Inquiry</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy Formatted Inquiry</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
