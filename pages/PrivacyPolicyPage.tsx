import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { SITE_CONFIG } from '../data/siteConfig';
import { Link } from '../router';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="pt-28 md:pt-36 pb-20 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />

        <article className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-sm space-y-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">
            Privacy Policy — {SITE_CONFIG.brandName}
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            {SITE_CONFIG.brandName} respects your privacy and handles inquiry information submitted through {SITE_CONFIG.siteUrl} solely for responding to commercial IT hardware, networking, CCTV, support, and AMC requests.
          </p>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-slate-900 font-display">1. Information We Collect</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              When you submit a quote or contact form on our website, we collect your name, work email address, contact phone number, requested service category, and requirement details so our engineering desk can prepare an accurate proposal.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-slate-900 font-display">2. How Information Is Used</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Submitted quote inquiries are forwarded to our internal support and sales team via email (Resend API) solely to respond to your service request. We do not sell or rent client contact data to third-party marketers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-slate-900 font-display">3. Contact for Privacy Requests</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              To update or remove your inquiry data, contact us at{' '}
              <a href={SITE_CONFIG.emails[0].href} className="text-primary-600 font-semibold hover:underline">
                {SITE_CONFIG.emails[0].display}
              </a>{' '}
              or call{' '}
              <a href={SITE_CONFIG.phones[0].href} className="text-primary-600 font-semibold hover:underline">
                {SITE_CONFIG.phones[0].display}
              </a>
              .
            </p>
          </section>

          <div className="pt-4 border-t border-slate-200">
            <Link to="/contact" className="text-sm font-bold text-primary-600 hover:underline">
              &larr; Return to Contact &amp; Quote Desk
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
