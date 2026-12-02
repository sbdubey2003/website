import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import Contact from '../components/Contact';
import { SITE_CONFIG } from '../data/siteConfig';

const ContactPage: React.FC = () => {
  return (
    <div className="pt-28 md:pt-36 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 pt-4">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-3 font-display">
            Contact Network 4 Technologies (N4T) in Faridabad
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Reach our engineering and commercial sales desk across {SITE_CONFIG.serviceAreas.join(', ')} for IT hardware, networking, CCTV, or AMC quotations.
          </p>
          {/* TODO: Embed verified Google Maps location iframe once exact street address / Google Business Profile pin is confirmed */}
        </div>
      </div>

      <Contact />
    </div>
  );
};

export default ContactPage;
