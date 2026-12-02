import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import CTA from '../components/CTA';
import { Link } from '../router';
import { SERVICE_OFFERINGS } from '../data/servicesData';
import { ArrowRightIcon } from '../components/Icons';

const BlogPage: React.FC = () => {
  return (
    <div className="pt-28 md:pt-36 bg-slate-50">
      <section className="pb-20 bg-gradient-to-b from-white via-blue-50/30 to-slate-50">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Blog' }]} />

          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-primary-700 uppercase tracking-widest mb-4">
            N4T Knowledge Hub
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 font-display">
            IT Infrastructure, Networking &amp; Security Guides
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-10">
            Technical playbooks and buying guides for SMEs, offices, schools, and warehouses across Faridabad and Delhi NCR.
          </p>

          <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm mb-12">
            <h2 className="text-xl font-bold text-slate-900 mb-3 font-display">
              Editorial Hub Ready for Local &amp; Technical Articles
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              We are organizing practical guides covering IT AMC pricing, CAT6A vs optical fiber cabling, IP CCTV NVR storage sizing, and enterprise Wi-Fi planning. In the meantime, explore our dedicated solution pages:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SERVICE_OFFERINGS.map((service) => (
                <Link
                  key={service.slug}
                  to={service.path}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-primary-500 transition flex items-center justify-between"
                >
                  <span className="text-sm font-bold text-slate-800">{service.shortTitle}</span>
                  <ArrowRightIcon className="w-4 h-4 text-primary-600" />
                </Link>
              ))}
            </div>
            {/* TODO: Populate full long-tail blog posts & BlogPosting schema in Step 6 after approval */}
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
};

export default BlogPage;
