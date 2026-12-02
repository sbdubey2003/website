import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import AMCCalculator from '../components/AMCCalculator';
import CTA from '../components/CTA';
import { Link } from '../router';
import { ServiceOffering, getServiceBySlug } from '../data/servicesData';
import { SITE_CONFIG } from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';
import { CheckCircleIcon, ArrowRightIcon, PhoneIcon, WhatsAppIcon } from '../components/Icons';

interface ServiceDetailPageProps {
  service: ServiceOffering;
}

const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ service }) => {
  const relatedServices = service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceOffering => Boolean(item));

  return (
    <div className="pt-28 md:pt-36 bg-slate-50">
      <section className="pb-16 bg-gradient-to-b from-white via-blue-50/30 to-slate-50 border-b border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Services', to: '/services' },
              { label: service.shortTitle },
            ]}
          />

          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-primary-700 uppercase tracking-widest mb-4">
            {service.badge} &bull; {SITE_CONFIG.shortName}
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-6 font-display">
            {service.h1}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">{service.summary}</p>

          <div className="flex flex-wrap items-center gap-4 mb-12">
            <Link
              to={`/contact?service=${encodeURIComponent(service.contactOption)}`}
              onClick={() => trackEvent('get_quote_click', { location: service.slug })}
              className="inline-flex items-center px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-primary-600 to-secondary-600 shadow-lg"
            >
              <span>Request Commercial Quote</span>
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Link>

            <a
              href={SITE_CONFIG.phones[0].href}
              onClick={() => trackEvent('tel_click', { location: service.slug })}
              className="inline-flex items-center px-6 py-3.5 rounded-xl text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:border-primary-600 hover:text-primary-600 transition"
            >
              <PhoneIcon className="w-4 h-4 mr-2 text-primary-600" />
              <span>Call {SITE_CONFIG.phones[0].display}</span>
            </a>

            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: service.slug })}
              className="inline-flex items-center px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 transition"
            >
              <WhatsAppIcon className="w-4 h-4 mr-2" />
              <span>WhatsApp Desk</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-7 shadow-sm space-y-5">
              <h2 className="text-2xl font-bold text-slate-900 font-display">
                Service Overview &amp; Regional Scope
              </h2>
              {service.overview.map((paragraph, idx) => (
                <p key={idx} className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {paragraph}
                </p>
              ))}

              <h2 className="text-xl font-bold text-slate-900 pt-3 font-display">
                Key Business Benefits
              </h2>
              <ul className="space-y-2.5">
                {service.benefits.map((item) => (
                  <li key={item} className="flex items-start text-sm text-slate-700">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-700 mr-2.5 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="text-lg font-bold text-slate-900 pt-3 font-display">
                Technical Deliverables Included
              </h3>
              <ul className="space-y-2.5">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start text-sm text-slate-700">
                    <CheckCircleIcon className="w-4 h-4 text-primary-600 mr-2.5 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-slate-200 rounded-3xl p-7 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900 mb-3 font-display">
                  Who We Serve
                </h2>
                <ul className="space-y-2 text-sm text-slate-600">
                  {service.customerSegments.map((seg) => (
                    <li key={seg} className="flex items-start">
                      <span className="text-primary-600 font-bold mr-2" aria-hidden="true">
                        &rsaquo;
                      </span>
                      <span>{seg}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-slate-200 rounded-3xl p-7 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900 mb-3 font-display">
                  Supported OEM Brands &amp; Platforms
                </h2>
                <div className="flex flex-wrap gap-2">
                  {service.brands.map((brand) => (
                    <span
                      key={brand}
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-50 border border-slate-200 text-slate-700"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-3xl p-7 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900 mb-3 font-display">
                  Service Coverage Area
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-3">
                  On-site engineering and rapid deployment across {SITE_CONFIG.serviceAreas.join(', ')}.
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Looking to bundle ongoing support? Explore{' '}
                  <Link to="/services/enterprise-amc" className="text-primary-600 font-semibold hover:underline">
                    Enterprise IT AMC Contracts
                  </Link>{' '}
                  or{' '}
                  <Link to="/contact" className="text-primary-600 font-semibold hover:underline">
                    schedule a site visit
                  </Link>
                  .
                </p>
              </div>
            </aside>
          </div>

          {/* 4-Step Delivery Process */}
          <div className="bg-white border border-slate-200 rounded-3xl p-7 sm:p-9 shadow-sm mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 font-display">
              Our 4-Step Implementation Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.process.map((item) => (
                <div key={item.step} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <span className="inline-block text-xs font-extrabold font-mono text-primary-700 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-lg mb-3">
                    STEP {item.step}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mb-2 font-display">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Frequently Asked Questions */}
          <div className="bg-white border border-slate-200 rounded-3xl p-7 sm:p-9 shadow-sm mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 font-display">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {service.faqs.map((faq) => (
                <div key={faq.question} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <h3 className="text-base font-bold text-slate-900 mb-2 font-display">{faq.question}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          {relatedServices.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6 font-display">Related N4T Services</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedServices.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={rel.path}
                    className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-primary-500 hover:shadow-md transition block"
                  >
                    <h3 className="text-base font-bold text-slate-900 mb-2 font-display">{rel.shortTitle}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-3">{rel.summary}</p>
                    <span className="text-xs font-bold text-primary-600 inline-flex items-center">
                      Explore service <ArrowRightIcon className="w-3.5 h-3.5 ml-1" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {service.slug === 'enterprise-amc' && <AMCCalculator />}
      <CTA />
    </div>
  );
};

export default ServiceDetailPage;
