import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import Contact from '../components/Contact';
import BlurText from '../components/reactbits/BlurText';
import SpotlightCard from '../components/reactbits/SpotlightCard';
import Magnet from '../components/reactbits/Magnet';
import { SITE_CONFIG } from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';
import { PhoneIcon, WhatsAppIcon } from '../components/Icons';

const ContactPage: React.FC = () => {
  return (
    <div className="pt-28 md:pt-36 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 pt-4">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
        <div className="max-w-3xl mb-8">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-3 font-display">
            <BlurText text="Contact Network 4 Technologies (N4T) in Faridabad" />
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
            Reach our engineering and commercial sales desk across {SITE_CONFIG.serviceAreas.join(', ')} for IT hardware, networking, CCTV, or AMC quotations.
          </p>
          <div className="flex flex-wrap gap-3">
            <Magnet padding={20} strength={0.12}>
              <a
                href={SITE_CONFIG.phones[0].href}
                onClick={() => trackEvent('tel_click', { location: 'contact_hero' })}
                className="inline-flex items-center px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 transition shadow-sm"
              >
                <PhoneIcon className="w-4 h-4 mr-2" />
                <span>Call {SITE_CONFIG.phones[0].display}</span>
              </a>
            </Magnet>
            <Magnet padding={20} strength={0.12}>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'contact_hero' })}
                className="inline-flex items-center px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 transition shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4 mr-2" />
                <span>WhatsApp Direct</span>
              </a>
            </Magnet>
          </div>
        </div>
      </div>

      <Contact />

      {/* Embedded Service Area Map (Faridabad 121003; TODO: replace q= query with exact verified street pin / GBP CID) */}
      <section className="pb-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6">
          <SpotlightCard
            spotlightColor="rgba(37, 99, 235, 0.06)"
            className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-2 font-display">
              Faridabad Headquarters &amp; Delhi NCR Service Area
            </h2>
            <p className="text-sm text-slate-600 mb-5">
              Registered base: {SITE_CONFIG.address.display}. Serving offices, industrial units, schools, and retailers across Faridabad, Gurugram, Noida, Greater Noida, and Delhi NCR.
            </p>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <iframe
                title="N4T Network 4 Technologies Service Location - Faridabad, Haryana 121003"
                src="https://www.google.com/maps?q=Faridabad,Haryana+121003,India&output=embed"
                width="100%"
                height="360"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </SpotlightCard>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
