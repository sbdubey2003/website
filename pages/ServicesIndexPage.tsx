import React from 'react';
import { Layers } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import AMCCalculator from '../components/AMCCalculator';
import CTA from '../components/CTA';
import BlurText from '../components/reactbits/BlurText';
import ShinyText from '../components/reactbits/ShinyText';
import SpotlightCard from '../components/reactbits/SpotlightCard';
import GlareHover from '../components/reactbits/GlareHover';
import Magnet from '../components/reactbits/Magnet';
import { Link } from '../router';
import { SERVICE_OFFERINGS } from '../data/servicesData';
import { CheckCircleIcon, ArrowRightIcon } from '../components/Icons';

const ServicesIndexPage: React.FC = () => {
  return (
    <div className="pt-28 md:pt-36 bg-slate-50">
      <section className="pb-20 bg-gradient-to-b from-white via-blue-50/30 to-slate-50">
        <div className="container mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Services' }]} />

          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-primary-700 uppercase tracking-widest mb-4">
              <Layers className="w-3.5 h-3.5 text-primary-600" aria-hidden="true" />
              <ShinyText speed={4.5}>End-To-End Enterprise Capabilities</ShinyText>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 font-display">
              <BlurText text="Comprehensive IT Solutions & Services in Faridabad & Delhi NCR" />
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Explore dedicated N4T service offerings for commercial hardware procurement, structured LAN &amp; Wi-Fi networking, IP CCTV surveillance, rapid IT repair, and enterprise Annual Maintenance Contracts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICE_OFFERINGS.map((service) => (
              <GlareHover key={service.slug} className="rounded-3xl" glareOpacity={0.18}>
                <SpotlightCard
                  spotlightColor="rgba(37, 99, 235, 0.1)"
                  className="bg-white border border-slate-200/90 rounded-3xl p-7 flex flex-col justify-between h-full shadow-sm hover:shadow-xl hover:border-blue-400/60 transition-all duration-300"
                >
                  <article className="flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-blue-50 text-blue-700 border border-blue-200">
                          {service.badge}
                        </span>
                      </div>

                      <h2 className="text-xl font-bold text-slate-900 mb-3 font-display">
                        <Link to={service.path} className="hover:text-primary-600 transition-colors">
                          {service.name}
                        </Link>
                      </h2>

                      <p className="text-sm text-slate-600 leading-relaxed mb-5">{service.summary}</p>

                      <ul className="space-y-2 mb-6 pt-4 border-t border-slate-100">
                        {service.deliverables.slice(0, 3).map((item) => (
                          <li key={item} className="flex items-start text-xs text-slate-700 font-medium">
                            <CheckCircleIcon className="w-4 h-4 text-emerald-700 mr-2 flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <Magnet className="w-full" padding={18} strength={0.1}>
                        <Link
                          to={service.path}
                          className="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 transition"
                        >
                          <span>View Service Details</span>
                          <ArrowRightIcon className="w-3.5 h-3.5 ml-2" />
                        </Link>
                      </Magnet>
                    </div>
                  </article>
                </SpotlightCard>
              </GlareHover>
            ))}
          </div>
        </div>
      </section>

      <AMCCalculator />
      <CTA />
    </div>
  );
};

export default ServicesIndexPage;
