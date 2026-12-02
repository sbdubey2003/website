import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import WhyChooseUs from '../components/WhyChooseUs';
import CTA from '../components/CTA';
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

          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-primary-700 uppercase tracking-widest mb-4">
            About Network 4 Technologies
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-6 font-display">
            Enterprise IT Infrastructure &amp; Support Partner in Faridabad &amp; Delhi NCR
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
            {SITE_CONFIG.brandName} delivers commercial IT hardware procurement, structured CAT6 and optical fiber networking, IP CCTV surveillance, chip-level repair, and SLA-driven Annual Maintenance Contracts (AMC) across {SITE_CONFIG.serviceAreas.join(', ')}.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-3 font-display">What We Do</h2>
              <ul className="space-y-2.5 text-sm text-slate-600">
                {SERVICE_OFFERINGS.map((service) => (
                  <li key={service.slug} className="flex items-start">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-600 mr-2 mt-0.5 flex-shrink-0" />
                    <Link to={service.path} className="hover:text-primary-600 font-medium">
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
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
              {/* TODO: Expand About page with verified founding year, company registration/GST, team certifications, client logos, and case studies once confirmed */}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/services"
              className="inline-flex items-center px-6 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-primary-600 to-secondary-600 shadow-md"
            >
              <span>Explore Our Services</span>
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Link>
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
