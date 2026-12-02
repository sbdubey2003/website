import React, { useState, useEffect } from 'react';
import { AlertTriangle, Sparkles, Loader2, Headphones } from 'lucide-react';
import { useRouter } from '../router';
import { SITE_CONFIG } from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';
import ShinyText from './reactbits/ShinyText';
import SpotlightCard from './reactbits/SpotlightCard';
import GlareHover from './reactbits/GlareHover';
import Magnet from './reactbits/Magnet';
import {
  MapMarkerIcon,
  PhoneIcon,
  EnvelopeIcon,
  ClockIcon,
  WhatsAppIcon,
  CheckCircleIcon,
  ArrowRightIcon,
} from './Icons';

const serviceOptions = [
  'IT AMC Support',
  'Hardware Procurement (PCs/Laptops)',
  'Networking & Structured Cabling',
  'CCTV & Surveillance Setup',
  'Emergency IT Support / Repair',
  'Data Center / Server Rack Setup',
];

const Contact: React.FC = () => {
  const { search } = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'IT AMC Support',
    message: '',
  });
  const [isPrefilled, setIsPrefilled] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [needsKeyNotice, setNeedsKeyNotice] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(search);
    const serviceParam = params.get('service');
    const messageParam = params.get('message');
    if (serviceParam || messageParam) {
      setFormData((prev) => ({
        ...prev,
        service: serviceParam && serviceOptions.includes(serviceParam) ? serviceParam : prev.service,
        message: messageParam || prev.message,
      }));
      setIsPrefilled(true);
    }
  }, [search]);

  useEffect(() => {
    const handlePrefill = (event: Event) => {
      const custom = event as CustomEvent<{ service?: string; message?: string }>;
      const detail = custom.detail || {};
      setFormData((prev) => ({
        ...prev,
        service: detail.service && serviceOptions.includes(detail.service) ? detail.service : prev.service,
        message: detail.message || prev.message,
      }));
      setIsPrefilled(true);
    };
    window.addEventListener('n4t-prefill-quote', handlePrefill);
    return () => window.removeEventListener('n4t-prefill-quote', handlePrefill);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setFeedbackMessage('');
    setNeedsKeyNotice(false);

    try {
      const response = await fetch('/api/send-quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        trackEvent('quote_form_submit', { service: formData.service });
        setStatus('success');
        setFeedbackMessage(result.message || 'Quote inquiry dispatched to engineering desk!');
        setIsPrefilled(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: 'IT AMC Support',
          message: '',
        });
      } else {
        setStatus('error');
        setFeedbackMessage(result.error || 'Failed to dispatch quote request via Resend API.');
        if (result.needsConfig) {
          setNeedsKeyNotice(true);
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to connect to the email server. Please check your network.';
      setStatus('error');
      setFeedbackMessage(msg);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-slate-50 text-slate-900 relative">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-primary-700 uppercase tracking-widest mb-4">
            <Headphones className="w-3.5 h-3.5 text-primary-600" aria-hidden="true" />
            <ShinyText speed={4.5}>Connect With Our Engineers</ShinyText>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 font-display">
            Let&apos;s Discuss Your Technology Requirements
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Have an immediate hardware requirement or need ongoing IT maintenance? Our solution architects respond within 30 minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form: Inquiries & Quotes */}
          <SpotlightCard
            spotlightColor="rgba(37, 99, 235, 0.08)"
            className="lg:col-span-7 bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <h3 className="text-2xl font-bold text-slate-900 font-display">
                Request a Commercial Quote
              </h3>
              {isPrefilled && (
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[11px] font-bold text-primary-700">
                  <Sparkles className="w-3 h-3 text-primary-600" aria-hidden="true" />
                  <span>Requirement Prefilled</span>
                </span>
              )}
            </div>
            <p className="text-sm text-slate-500 mb-8">
              Fill in your organization&apos;s details below to receive a formal scope of work &amp; estimate.
            </p>

            {/* Status Notifications */}
            {status === 'success' && (
              <div
                role="status"
                aria-live="polite"
                className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-start space-x-3"
              >
                <CheckCircleIcon className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div className="font-bold text-emerald-900">Commercial Quote Request Dispatched!</div>
                  <div className="text-emerald-700 mt-0.5">
                    Your details have been successfully forwarded to our engineering inbox via Resend. Our solution architects will contact you within 30 minutes.
                  </div>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                aria-live="assertive"
                className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 space-y-2"
              >
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-sm">
                    <div className="font-bold">Inquiry Notice</div>
                    <div className="text-amber-800 text-xs mt-0.5">{feedbackMessage}</div>
                  </div>
                </div>

                {needsKeyNotice && (
                  <div className="text-xs bg-white/70 p-3 rounded-xl border border-amber-200 text-slate-700">
                    <strong>Quick Setup:</strong> Open your <code className="bg-amber-100 px-1 py-0.5 rounded font-mono text-amber-900">.env</code> file and add your Resend API Key:
                    <div className="font-mono text-[11px] bg-slate-900 text-emerald-400 p-2 rounded mt-1.5 overflow-x-auto">
                      RESEND_API_KEY=re_your_api_key_here
                    </div>
                  </div>
                )}

                <div className="pt-2 flex items-center justify-between border-t border-amber-200/60 text-xs">
                  <span className="text-slate-600">Need instant response?</span>
                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-emerald-700 font-bold hover:underline"
                  >
                    Send directly on WhatsApp &rarr;
                  </a>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name-input" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Your Full Name *
                  </label>
                  <input
                    id="name-input"
                    name="name"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="next"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-primary-600 focus:ring-1 focus:ring-primary-600 transition text-sm"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email-input" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Company / Work Email *
                  </label>
                  <input
                    id="email-input"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    enterKeyHint="next"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-primary-600 focus:ring-1 focus:ring-primary-600 transition text-sm"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="phone-input" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Contact Phone Number *
                  </label>
                  <input
                    id="phone-input"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    enterKeyHint="next"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-primary-600 focus:ring-1 focus:ring-primary-600 transition text-sm"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="service-select" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Primary Service Needed
                  </label>
                  <select
                    id="service-select"
                    name="service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:bg-white focus:border-primary-600 focus:ring-1 focus:ring-primary-600 transition text-sm"
                  >
                    {serviceOptions.map((opt, idx) => (
                      <option key={idx} value={opt} className="bg-white text-slate-900">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message-textarea" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Requirement Scope &amp; Details *
                </label>
                <textarea
                  id="message-textarea"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about the number of computers, office locations, timeline, or current technical challenges..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-primary-600 focus:ring-1 focus:ring-primary-600 transition text-sm"
                  required
                ></textarea>
              </div>

              <Magnet className="w-full" padding={24} strength={0.1}>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className={`w-full py-4 px-8 rounded-xl font-bold text-white transition duration-300 flex items-center justify-center space-x-2 text-base shadow-xl shadow-blue-500/20 cursor-pointer ${
                    status === 'loading'
                      ? 'bg-primary-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 active:scale-[0.99]'
                  }`}
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" aria-hidden="true" />
                      <span>Sending to Engineering Desk...</span>
                    </>
                  ) : (
                    <>
                      <span>Request Commercial Quote</span>
                      <ArrowRightIcon className="w-5 h-5" />
                    </>
                  )}
                </button>
              </Magnet>
            </form>
          </SpotlightCard>

          {/* Right Column: Direct Info & Quick Hotline */}
          <div className="lg:col-span-5 space-y-6">
            <SpotlightCard
              spotlightColor="rgba(8, 145, 178, 0.1)"
              className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm"
            >
              <h3 className="text-xl font-bold text-slate-900 mb-6 font-display">
                Headquarters &amp; Contact
              </h3>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-blue-50 text-primary-600 border border-blue-100 flex items-center justify-center mr-4">
                    <MapMarkerIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">Registered Address</h4>
                    <p className="text-sm text-slate-600 mt-0.5">{SITE_CONFIG.address.display}</p>
                    <span className="text-[11px] text-slate-500 block mt-0.5">
                      Serving Faridabad, Gurugram, Delhi NCR &amp; All Major Cities
                    </span>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-700 border border-cyan-100 flex items-center justify-center mr-4">
                    <PhoneIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">Direct Phone Hotlines</h4>
                    <div className="mt-1 space-y-1">
                      {SITE_CONFIG.phones.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.href}
                          onClick={() => trackEvent('tel_click', { location: 'contact_card' })}
                          className="block text-sm text-slate-700 hover:text-primary-600 font-mono font-medium transition py-0.5"
                        >
                          {phone.display} ({phone.label})
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center justify-center mr-4">
                    <EnvelopeIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">Email Addresses</h4>
                    <div className="mt-1 space-y-1">
                      {SITE_CONFIG.emails.map((email) => (
                        <a
                          key={email.href}
                          href={email.href}
                          className="block text-sm text-slate-700 hover:text-emerald-700 font-medium transition py-0.5"
                        >
                          {email.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 border border-amber-100 flex items-center justify-center mr-4">
                    <ClockIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">Operation Hours</h4>
                    <p className="text-sm text-slate-600 mt-0.5">{SITE_CONFIG.openingHoursDisplay}</p>
                    <span className="text-[11px] text-emerald-700 font-semibold block mt-0.5">
                      ● Active Emergency Response Available
                    </span>
                  </div>
                </div>
              </div>
            </SpotlightCard>

            {/* Direct WhatsApp Quick Chat Banner */}
            <GlareHover className="rounded-3xl" glareOpacity={0.2}>
              <div className="rounded-3xl p-6 bg-emerald-50 border border-emerald-200/80 shadow-md flex items-center justify-between gap-3">
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-2xl bg-emerald-700 text-white shadow-md">
                    <WhatsAppIcon className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">Instant WhatsApp Chat</div>
                    <div className="text-xs text-slate-600">Directly message our IT Support Desk</div>
                  </div>
                </div>
                <Magnet padding={18} strength={0.14}>
                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { location: 'contact_banner' })}
                    className="inline-block px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 shadow transition whitespace-nowrap"
                  >
                    Chat Now
                  </a>
                </Magnet>
              </div>
            </GlareHover>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
