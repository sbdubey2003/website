import React from 'react';
import { Award } from 'lucide-react';
import { useRouter } from '../router';
import ShinyText from './reactbits/ShinyText';
import SpotlightCard from './reactbits/SpotlightCard';
import GlareHover from './reactbits/GlareHover';
import {
  UserTieIcon,
  ShieldIcon,
  BoltIcon,
  RupeeIcon,
  CheckCircleIcon,
} from './Icons';
import { getBrandIcon } from './BrandLogos';

const WhyChooseUs: React.FC = () => {
  const { navigate } = useRouter();
  const pillars = [
    {
      title: 'Certified OEM Engineers',
      desc: 'Our technical team holds certifications across Microsoft, Cisco, Linux, and major CCTV manufacturers with 15+ years hands-on field experience.',
      icon: <UserTieIcon className="w-8 h-8 text-blue-600" />,
      badge: 'Certified Experts',
      spotlight: 'rgba(37, 99, 235, 0.12)',
    },
    {
      title: 'Guaranteed Emergency SLA',
      desc: 'Rapid on-site arrival within 2-4 hours for critical server down, network failure, or CCTV blackouts to protect your business continuity.',
      icon: <BoltIcon className="w-8 h-8 text-amber-600" />,
      badge: '< 2 Hr Response',
      spotlight: 'rgba(217, 119, 6, 0.12)',
    },
    {
      title: '100% Genuine OEM Spares',
      desc: 'We never compromise on component quality. All replacement parts, optical fiber, cables, and hard drives are authentic, covered by manufacturer warranty.',
      icon: <ShieldIcon className="w-8 h-8 text-emerald-600" />,
      badge: 'OEM Genuine',
      spotlight: 'rgba(5, 150, 105, 0.12)',
    },
    {
      title: 'Cost-Effective ROI',
      desc: 'Budget-friendly maintenance contracts and competitive hardware wholesale pricing with zero hidden charges or surprise callout fees.',
      icon: <RupeeIcon className="w-8 h-8 text-indigo-600" />,
      badge: 'Transparent',
      spotlight: 'rgba(79, 70, 229, 0.12)',
    },
  ];

  const brandPartners = [
    'Dell Technologies', 'HP Enterprise', 'Lenovo Think', 'Cisco Systems',
    'CP Plus', 'Hikvision', 'D-Link Networks', 'Schneider APC',
    'Fortinet', 'Microsoft', 'Intel', 'Canon',
  ];

  const handleBrandQuote = (brand: string) => {
    const prefillMessage = `Hi N4T Team, please share corporate pricing & availability for genuine ${brand} hardware and enterprise solutions.`;
    const contact = document.getElementById('contact');
    if (contact) {
      contact.scrollIntoView({ behavior: 'smooth' });
      window.dispatchEvent(
        new CustomEvent('n4t-prefill-quote', {
          detail: { service: 'Hardware Procurement (PCs/Laptops)', message: prefillMessage },
        })
      );
    } else {
      navigate(
        `/contact?service=${encodeURIComponent('Hardware Procurement (PCs/Laptops)')}&message=${encodeURIComponent(prefillMessage)}`
      );
    }
  };

  return (
    <section id="why-us" className="py-24 md:py-32 bg-slate-50 text-slate-900 relative tech-grid-light">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700 uppercase tracking-widest mb-4">
            <Award className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
            <ShinyText speed={4.5}>Proven Industry Excellence</ShinyText>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 font-display">
            Why Businesses Across India Trust N4T
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            We bridge the gap between complex hardware technology and reliable day-to-day operations with enterprise precision.
          </p>
        </div>

        {/* 4 Pillars Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {pillars.map((pillar, index) => (
            <GlareHover key={index} className="rounded-3xl" glareOpacity={0.2}>
              <SpotlightCard
                spotlightColor={pillar.spotlight}
                className="bg-white border border-slate-200/90 rounded-3xl p-7 flex flex-col justify-between h-full shadow-sm hover:shadow-xl hover:border-blue-400/50 transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 group-hover:bg-blue-50 transition duration-300">
                      {pillar.icon}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                      {pillar.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-primary-600 transition-colors font-display">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-xs text-emerald-700 font-semibold">
                  <CheckCircleIcon className="w-4 h-4 mr-1.5 flex-shrink-0 text-emerald-600" />
                  <span>Verified Quality Standard</span>
                </div>
              </SpotlightCard>
            </GlareHover>
          ))}
        </div>

        {/* Brand Ecosystem Bento Card */}
        <SpotlightCard
          spotlightColor="rgba(37, 99, 235, 0.08)"
          className="rounded-3xl p-8 sm:p-10 bg-white border border-slate-200 shadow-md text-center"
        >
          <div className="flex items-center justify-center space-x-2 text-xs font-bold uppercase tracking-widest text-primary-600 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
            <span>Enterprise Partner Ecosystem</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-3 font-display">
            Authorized Hardware &amp; Enterprise Solution Partners
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto mb-8">
            We procure directly through certified OEM distribution channels, ensuring 100% authentic serials and active manufacturer warranties. Click any OEM to request a corporate quote.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
            {brandPartners.map((brand) => (
              <button
                type="button"
                key={brand}
                className="h-16 px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-center hover:bg-white hover:border-blue-400 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group cursor-pointer"
                title={`Request corporate quote for ${brand}`}
                aria-label={`Request quote for ${brand}`}
                onClick={() => handleBrandQuote(brand)}
              >
                <div className="flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                  {getBrandIcon(brand, 'h-7 w-auto max-h-7 object-contain')}
                </div>
              </button>
            ))}
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
};

export default WhyChooseUs;
