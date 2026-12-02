import React from 'react';
import { Building2 } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import WhyChooseUs from '../components/WhyChooseUs';
import CTA from '../components/CTA';
import BlurText from '../components/reactbits/BlurText';
import ShinyText from '../components/reactbits/ShinyText';
import SpotlightCard from '../components/reactbits/SpotlightCard';
import Magnet from '../components/reactbits/Magnet';
import { Link } from '../router';
import { SITE_CONFIG } from '../data/siteConfig';
import { SERVICE_OFFERINGS } from '../data/servicesData';
import { CheckCircleIcon, ArrowRightIcon } from '../components/Icons';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-28 md:pt-36 bg-slate-50">
      <section className="pb-16 bg-gradient-to-b from-white via-blue-50/30 to-slate-50 border-b border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About N4T' }]} />

          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-primary-700 uppercase tracking-widest mb-4">
            <Building2 className="w-3.5 h-3.5 text-primary-600" aria-hidden="true" />
            <ShinyText speed={4.5}>About Network 4 Technologies</ShinyText>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-6 font-display">
            <BlurText text="Enterprise IT Infrastructure & Support Partner in Faridabad & Delhi NCR" />
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
            {SITE_CONFIG.brandName} delivers commercial IT hardware procurement, structured CAT6 and optical fiber networking, IP CCTV surveillance, chip-level repair, and SLA-driven Annual Maintenance Contracts (AMC) across {SITE_CONFIG.serviceAreas.join(', ')}.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <SpotlightCard
              spotlightColor="rgba(37, 99, 235, 0.08)"
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
            >
              <h2 className="text-xl font-bold text-slate-900 mb-3 font-display">What We Do</h2>
              <ul className="space-y-2.5 text-sm text-slate-600">
                {SERVICE_OFFERINGS.map((service) => (
                  <li key={service.slug} className="flex items-start">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-700 mr-2 mt-0.5 flex-shrink-0" />
                    <Link to={service.path} className="hover:text-primary-600 font-medium">
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </SpotlightCard>

            <SpotlightCard
              spotlightColor="rgba(8, 145, 178, 0.08)"
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
            >
              <h2 className="text-xl font-bold text-slate-900 mb-3 font-display">Registered Details &amp; Coverage</h2>
              <dl className="space-y-2.5 text-sm text-slate-600">
                <div>
                  <dt className="font-bold text-slate-800">Brand Name</dt>
                  <dd>{SITE_CONFIG.brandName}</dd>
                </div>
                <div>
                  <dt className="font-bold text-slate-800">Headquarters</dt>
                  <dd>{SITE_CONFIG.address.display}</dd>
                </div>
                <div>
                  <dt className="font-bold text-slate-800">Support Desk Hours</dt>
                  <dd>{SITE_CONFIG.openingHoursDisplay}</dd>
                </div>
                <div>
                  <dt className="font-bold text-slate-800">Direct Contact</dt>
                  <dd>
                    <a href={SITE_CONFIG.phones[0].href} className="text-primary-600 font-semibold hover:underline">
                      {SITE_CONFIG.phones[0].display}
                    </a>{' '}
                    &bull;{' '}
                    <a href={SITE_CONFIG.emails[0].href} className="text-primary-600 font-semibold hover:underline">
                      {SITE_CONFIG.emails[0].display}
                    </a>
                  </dd>
                </div>
              </dl>
            </SpotlightCard>
          </div>

          {/* Trust & Verification Section (Real OEM Info + Explicit TODOs for missing business proofs) */}
          <SpotlightCard
            spotlightColor="rgba(5, 150, 105, 0.08)"
            className="bg-white border border-slate-200 rounded-3xl p-7 shadow-sm mb-8"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-3 font-display">
              Trust, Partnerships &amp; Operational Standards
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              N4T supplies 100% genuine OEM-serialized hardware backed by official GST invoices and manufacturer warranty support across computing, networking, cybersecurity, and IP surveillance ecosystems.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="font-bold text-slate-900 mb-1">Years in Business</div>
                <p className="text-slate-600">
                  TODO: Confirm exact N4T company founding year and years of operation.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="font-bold text-slate-900 mb-1">Client Logos &amp; Testimonials</div>
                <p className="text-slate-600">
                  TODO: Add verified client logos, company names, and approved customer quotes.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="font-bold text-slate-900 mb-1">Case Studies &amp; Certifications</div>
                <p className="text-slate-600">
                  TODO: Add published case study metrics and ISO / OEM partner certificate numbers.
                </p>
              </div>
            </div>
          </SpotlightCard>

          <div className="flex flex-wrap gap-4">
            <Magnet padding={22} strength={0.14}>
              <Link
                to="/services"
                className="inline-flex items-center px-6 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-primary-600 to-secondary-600 shadow-md"
              >
                <span>Explore Our Services</span>
                <ArrowRightIcon className="w-4 h-4 ml-2" />
              </Link>
            </Magnet>
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 rounded-xl text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:border-primary-600 hover:text-primary-600 transition"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <CTA />
    </div>
  );
};

export default AboutPage;
