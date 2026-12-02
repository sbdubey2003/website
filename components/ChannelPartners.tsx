import React, { useState } from 'react';
import * as m from 'motion/react-m';
import { Link, useRouter } from '../router';
import LogoLoop from './reactbits/LogoLoop';
import SpotlightCard from './reactbits/SpotlightCard';
import GlareHover from './reactbits/GlareHover';
import ShinyText from './reactbits/ShinyText';
import Magnet from './reactbits/Magnet';
import {
  DellLogo,
  HPLogo,
  LenovoLogo,
  CPPlusLogo,
  CiscoLogo,
  HikvisionLogo,
  DLinkLogo,
  SchneiderAPCLogo,
  APCLogo,
  FortinetLogo,
  IntelLogo,
  MicrosoftLogo,
  AppleLogo,
  AsusLogo,
  CanonLogo,
  EpsonLogo,
  SophosLogo,
  DahuaLogo,
  UbiquitiLogo,
} from './BrandLogos';
import { CheckCircleIcon, ArrowRightIcon, ShieldIcon } from './Icons';

interface PartnerInfo {
  name: string;
  category: 'computing' | 'networking' | 'cctv' | 'infrastructure';
  tier: string;
  scope: string;
  logo: React.ReactNode;
  accentColor: string;
}

const ChannelPartners: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'computing' | 'networking' | 'cctv' | 'infrastructure'>(
    'all'
  );
  const { navigate } = useRouter();

  const marqueePartners = [
    { name: 'Dell Technologies', logo: <DellLogo className="h-8 w-8 object-contain" /> },
    { name: 'HP Inc. & HPE', logo: <HPLogo className="h-8 w-8 object-contain" /> },
    { name: 'Lenovo', logo: <LenovoLogo className="h-5 w-auto max-w-[100px] object-contain" /> },
    { name: 'Cisco Systems', logo: <CiscoLogo className="h-7 w-auto max-w-[72px] object-contain" /> },
    { name: 'CP PLUS', logo: <CPPlusLogo className="h-4.5 w-auto max-w-[106px] object-contain" /> },
    { name: 'Hikvision', logo: <HikvisionLogo className="h-4 w-auto max-w-[112px] object-contain" /> },
    { name: 'D-Link Networks', logo: <DLinkLogo className="h-5 w-auto max-w-[98px] object-contain" /> },
    { name: 'Schneider / APC', logo: <APCLogo className="h-7 w-auto max-w-[82px] object-contain" /> },
    { name: 'Fortinet', logo: <FortinetLogo className="h-4 w-auto max-w-[112px] object-contain" /> },
    { name: 'Intel', logo: <IntelLogo className="h-6 w-auto max-w-[72px] object-contain" /> },
    { name: 'Microsoft', logo: <MicrosoftLogo className="h-5 w-auto max-w-[104px] object-contain" /> },
    { name: 'Canon', logo: <CanonLogo className="h-5 w-auto max-w-[88px] object-contain" /> },
    { name: 'Epson', logo: <EpsonLogo className="h-5 w-auto max-w-[86px] object-contain" /> },
    { name: 'Sophos', logo: <SophosLogo className="h-4.5 w-auto max-w-[104px] object-contain" /> },
    { name: 'Ubiquiti UniFi', logo: <UbiquitiLogo className="h-7 w-auto object-contain" /> },
    { name: 'Apple', logo: <AppleLogo className="h-7 w-auto object-contain" /> },
    { name: 'Asus', logo: <AsusLogo className="h-4.5 w-auto max-w-[88px] object-contain" /> },
    { name: 'Dahua', logo: <DahuaLogo className="h-6 w-auto max-w-[98px] object-contain" /> },
  ];

  const showcasePartners: PartnerInfo[] = [
    {
      name: 'Dell Technologies',
      category: 'computing',
      tier: 'Direct Channel Partner',
      scope: 'OptiPlex Desktops, Latitude Laptops, PowerEdge Servers & OEM Spares',
      logo: <DellLogo className="h-9 w-9 object-contain" />,
      accentColor: 'hover:border-blue-500/80',
    },
    {
      name: 'HP Inc. & Enterprise',
      category: 'computing',
      tier: 'Authorized Partner',
      scope: 'ProDesk PCs, EliteBook Workstations, ProLiant Servers & LaserJet Printers',
      logo: <HPLogo className="h-9 w-9 object-contain" />,
      accentColor: 'hover:border-cyan-500/80',
    },
    {
      name: 'Lenovo Commercial',
      category: 'computing',
      tier: 'Commercial Channel Network',
      scope: 'ThinkPad Series, ThinkCentre Desktops, ThinkStation CAD Workstations',
      logo: <LenovoLogo className="h-6 w-auto max-w-[116px] object-contain" />,
      accentColor: 'hover:border-red-500/80',
    },
    {
      name: 'Cisco Systems',
      category: 'networking',
      tier: 'Premier Solution Integrator',
      scope: 'Catalyst Switches, Meraki Cloud Routers, Webex & Hardware Firewalls',
      logo: <CiscoLogo className="h-8 w-auto max-w-[86px] object-contain" />,
      accentColor: 'hover:border-sky-500/80',
    },
    {
      name: 'CP PLUS Security',
      category: 'cctv',
      tier: 'Strategic Surveillance Partner',
      scope: '4K IP Cameras, HD Dome/Bullet, 64-Ch NVRs, ANPR & Remote Cloud Video',
      logo: <CPPlusLogo className="h-5 w-auto max-w-[120px] object-contain" />,
      accentColor: 'hover:border-rose-500/80',
    },
    {
      name: 'Hikvision Digital',
      category: 'cctv',
      tier: 'Authorized CCTV System Integrator',
      scope: 'AcuSense AI Cameras, ColorVu Night Vision, Facial Recognition & Biometrics',
      logo: <HikvisionLogo className="h-4.5 w-auto max-w-[128px] object-contain" />,
      accentColor: 'hover:border-red-600/80',
    },
    {
      name: 'D-Link Networks',
      category: 'networking',
      tier: 'Certified Cabling & Switch Partner',
      scope: 'CAT6 / CAT6A Structured Cabling, Fiber Optic Trunks & Managed PoE Switches',
      logo: <DLinkLogo className="h-6 w-auto max-w-[112px] object-contain" />,
      accentColor: 'hover:border-emerald-500/80',
    },
    {
      name: 'Schneider Electric / APC',
      category: 'infrastructure',
      tier: 'Data Center Infrastructure Partner',
      scope: 'Smart-UPS Online, Floor Server Racks, High-Capacity PDUs & Surge Protection',
      logo: (
        <div className="flex items-center space-x-2.5">
          <APCLogo className="h-7 w-auto max-w-[70px] object-contain" />
          <span className="text-slate-300 font-bold" aria-hidden="true">
            |
          </span>
          <SchneiderAPCLogo className="h-6 w-auto max-w-[84px] object-contain" />
        </div>
      ),
      accentColor: 'hover:border-emerald-600/80',
    },
    {
      name: 'Fortinet',
      category: 'networking',
      tier: 'Security Integrator',
      scope: 'FortiGate UTM Firewalls, Secure SD-WAN, Anti-Ransomware & Zero-Trust',
      logo: <FortinetLogo className="h-4.5 w-auto max-w-[128px] object-contain" />,
      accentColor: 'hover:border-red-500/80',
    },
    {
      name: 'Sophos Cybersecurity',
      category: 'networking',
      tier: 'Synchronized Security Partner',
      scope: 'XGS Firewalls, Intercept X Endpoint Protection & Managed Threat Response',
      logo: <SophosLogo className="h-5 w-auto max-w-[118px] object-contain" />,
      accentColor: 'hover:border-blue-600/80',
    },
    {
      name: 'Ubiquiti UniFi',
      category: 'networking',
      tier: 'Enterprise Wireless Integrator',
      scope: 'UniFi 6 Pro Access Points, Dream Machine Pro Gateways & Cloud Key',
      logo: <UbiquitiLogo className="h-8 w-auto object-contain" />,
      accentColor: 'hover:border-sky-600/80',
    },
    {
      name: 'Canon & Epson Imaging',
      category: 'computing',
      tier: 'Authorized Printer Partner',
      scope: 'Laser Multifunction Copiers, EcoTank Network Systems & Plotters',
      logo: (
        <div className="flex items-center space-x-2.5">
          <CanonLogo className="h-5 w-auto max-w-[76px] object-contain" />
          <span className="text-slate-300 font-bold" aria-hidden="true">
            |
          </span>
          <EpsonLogo className="h-5 w-auto max-w-[74px] object-contain" />
        </div>
      ),
      accentColor: 'hover:border-indigo-500/80',
    },
  ];

  const categories = [
    { key: 'all', label: 'All Partners' },
    { key: 'computing', label: 'PCs, Laptops & Print' },
    { key: 'networking', label: 'Networking & Security' },
    { key: 'cctv', label: 'Surveillance & AI' },
    { key: 'infrastructure', label: 'Power & Racks' },
  ] as const;

  const filtered =
    activeCategory === 'all'
      ? showcasePartners
      : showcasePartners.filter((p) => p.category === activeCategory);

  const handleInquire = (brandName: string) => {
    const prefillMessage = `Inquiry for ${brandName} enterprise hardware / licensing / solutions.`;
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
      window.dispatchEvent(
        new CustomEvent('n4t-prefill-quote', {
          detail: { service: 'Hardware Procurement (PCs/Laptops)', message: prefillMessage },
        })
      );
    } else {
      navigate(
        `/contact?service=${encodeURIComponent('Hardware Procurement (PCs/Laptops)')}&message=${encodeURIComponent(
          prefillMessage
        )}`
      );
    }
  };

  return (
    <section
      id="channel-partners"
      className="py-20 md:py-28 bg-white border-y border-slate-200/90 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 right-1/4 w-96 h-96 bg-blue-50/60 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-50/60 rounded-full blur-3xl pointer-events-none"
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-primary-600" aria-hidden="true"></span>
            <ShinyText text="Authorized Channel Partnerships" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 font-display">
            Direct Alliances With Global Technology Leaders
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            N4T collaborates with world-leading OEMs to supply 100% genuine hardware, direct commercial procurement pricing, certified deployment, and manufacturer-backed on-site warranty.
          </p>
        </div>

        {/* ReactBits LogoLoop Marquee with WCAG Pause Control */}
        <LogoLoop
          className="mb-14"
          pauseLabel="OEM brand partner ticker"
          items={marqueePartners.map((p) => ({
            id: p.name,
            label: p.name,
            node: p.logo,
            onClick: () => handleInquire(p.name),
          }))}
        />

        {/* Interactive Category Filter Pills with Sliding Motion Indicator */}
        <div
          role="tablist"
          aria-label="Filter partners by category"
          className="flex flex-wrap justify-center gap-1.5 mb-10 p-1.5 bg-slate-100 rounded-2xl max-w-3xl mx-auto border border-slate-200"
        >
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.key)}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition duration-200 cursor-pointer ${
                  isSelected ? 'text-white' : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                {isSelected && (
                  <m.span
                    layoutId="partners-filter-pill"
                    className="absolute inset-0 rounded-xl bg-primary-600 shadow-sm border-b-2 border-primary-900"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Partner Grid Cards with ReactBits SpotlightCard + GlareHover */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filtered.map((partner) => (
            <GlareHover key={partner.name} className="rounded-2xl">
              <SpotlightCard
                spotlightColor="rgba(37, 99, 235, 0.1)"
                className={`h-full bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs hover:shadow-xl transition-all duration-300 group ${partner.accentColor}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4 gap-2">
                    <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center min-h-[50px] transition-transform duration-300 group-hover:scale-105">
                      {partner.logo}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-primary-700 border border-blue-200 text-right">
                      {partner.tier}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary-700 transition-colors font-display">
                    {partner.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{partner.scope}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center text-[11px] font-semibold text-emerald-700">
                    <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-700 mr-1 flex-shrink-0" />
                    <span>100% Genuine OEM</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleInquire(partner.name)}
                    className="text-xs font-bold text-primary-700 hover:text-primary-800 flex items-center group-hover:translate-x-0.5 transition-transform cursor-pointer py-1"
                  >
                    <span>Inquire Pricing</span>
                    <ArrowRightIcon className="w-3 h-3 ml-1" />
                  </button>
                </div>
              </SpotlightCard>
            </GlareHover>
          ))}
        </div>

        {/* OEM Quality Assurance Banner */}
        <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-blue-900/60">
          <div className="flex items-center space-x-4">
            <div className="p-3.5 rounded-2xl bg-blue-600/30 border border-blue-400/30 text-cyan-300 flex-shrink-0">
              <ShieldIcon className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white font-display">
                Zero Grey-Market Hardware. Direct OEM Warranty Guaranteed.
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
                All laptops, desktops, servers, switches, and surveillance hardware delivered by N4T carry verifiable serial numbers, official GST tax invoices, and full manufacturer warranty support.
              </p>
            </div>
          </div>
          <div className="flex-shrink-0 w-full md:w-auto text-center md:text-right">
            <Magnet strength={0.14}>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-slate-900 bg-white hover:bg-blue-50 hover:text-primary-700 shadow-md transition duration-200"
              >
                <span>Request Partner Price List</span>
                <ArrowRightIcon className="w-4 h-4 ml-2" />
              </Link>
            </Magnet>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChannelPartners;
