import { useEffect, useState, type FormEvent } from 'react';
import { Building2, CheckCircle2, Lock, Mail, Send } from 'lucide-react';
import { SERVICE_SELECT_OPTIONS, type ServiceOption } from '../data/clearCountData';

interface ContactSectionProps {
  recommendedService: ServiceOption | '';
}

export function ContactSection({ recommendedService }: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<string>(recommendedService);
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (recommendedService) {
      setService(recommendedService);
    }
  }, [recommendedService]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');
    setSubmitted(false);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedService = service.trim();
    const trimmedMessage = message.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName || !trimmedEmail || !trimmedService || !trimmedMessage) {
      setErrorMessage('Please complete all required fields before submitting.');
      return;
    }

    if (!emailPattern.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
    setFullName('');
    setEmail('');
    setService('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 bg-light-surface-container-lowest dark:bg-dark-surface border-t border-light-outline-variant/60 dark:border-dark-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Contact Details */}
          <div className="lg:col-span-5 bg-deep-navy text-pure-white p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-xl">
            <div className="flex flex-col gap-gutter-md">
              <span className="inline-flex items-center gap-2 self-start rounded-full bg-dark-teal px-3 py-1 font-label text-label-sm text-bright-aqua">
                Get in Touch
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white text-balance">
                Let&apos;s Work Together!
              </h2>
              <p className="font-body text-body-md text-soft-cyan/90 text-pretty">
                Partner with ClearCount for dependable virtual assistance and data solutions. Let&apos;s organize your workflow and make room for what matters most.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-md bg-dark-teal flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-bright-aqua" aria-hidden="true" />
                </span>
                <div>
                  <span className="block font-label text-label-sm text-soft-cyan/80">Email</span>
                  <a
                    href="mailto:recla.leaflor.va@gmail.com"
                    className="font-body text-body-md text-pure-white hover:text-bright-aqua transition-colors duration-state-change break-all"
                  >
                    recla.leaflor.va@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-md bg-dark-teal flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5 text-bright-aqua" aria-hidden="true" />
                </span>
                <div>
                  <span className="block font-label text-label-sm text-soft-cyan/80">Brand</span>
                  <span className="font-body text-body-md text-pure-white">ClearCount</span>
                </div>
              </div>

              <div className="pt-gutter-md border-t border-dark-teal flex items-start gap-2.5">
                <Lock className="w-4 h-4 text-bright-aqua mt-0.5 shrink-0" aria-hidden="true" />
                <p className="font-body text-body-sm text-soft-cyan/90">
                  Your information deserves care, accuracy, and confidentiality.
                </p>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7 p-gutter-lg sm:p-gutter-xl">
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-light-primary dark:text-dark-on-surface">
                    Full Name
                  </span>
                  <input
                    id="contact-name"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/70 px-gutter-md py-3 font-body text-body-md focus:border-primary-teal focus:ring-2 focus:ring-primary-teal/30 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-light-primary dark:text-dark-on-surface">
                    Email Address
                  </span>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/70 px-gutter-md py-3 font-body text-body-md focus:border-primary-teal focus:ring-2 focus:ring-primary-teal/30 focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-primary dark:text-dark-on-surface">
                  Service Needed
                </span>
                <select
                  id="contact-service"
                  name="service"
                  required
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface px-gutter-md py-3 font-body text-body-md focus:border-primary-teal focus:ring-2 focus:ring-primary-teal/30 focus:outline-none"
                >
                  <option value="">Select a service area</option>
                  {SERVICE_SELECT_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-primary dark:text-dark-on-surface">
                  Message
                </span>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the tasks or workflow you'd like to organize..."
                  className="w-full rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/70 px-gutter-md py-3 font-body text-body-md focus:border-primary-teal focus:ring-2 focus:ring-primary-teal/30 focus:outline-none"
                />
              </label>

              {errorMessage && (
                <p role="alert" className="font-body text-body-sm text-light-error dark:text-dark-error">
                  {errorMessage}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-xs">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-xl py-3.5 font-label text-label-lg shadow-sm hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal transition-opacity duration-state-change cursor-pointer whitespace-nowrap"
                >
                  <span>Send Inquiry</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Front-end prototype demo — no data is stored or transmitted.
                </span>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="mt-gutter-sm rounded-lg border border-primary-teal bg-light-secondary-container dark:bg-dark-secondary-container p-gutter-md flex items-start gap-3"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-light-on-secondary-container dark:text-dark-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-title text-title-md text-light-on-secondary-container dark:text-dark-on-secondary-container">
                      Demo Submission Received
                    </p>
                    <p className="font-body text-body-sm text-light-on-secondary-container dark:text-dark-on-secondary-container mt-1">
                      Thank you! This is an interactive front-end prototype, so no message was actually sent or stored. To reach ClearCount directly, please email{' '}
                      <a href="mailto:recla.leaflor.va@gmail.com" className="underline font-semibold">
                        recla.leaflor.va@gmail.com
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
