import React, { useState } from 'react';
import { Link, useRouter } from '../router';
import { 
  DellLogo, 
  HPLogo, 
  LenovoLogo, 
  CPPlusLogo, 
  CiscoLogo, 
  HikvisionLogo, 
  DLinkLogo, 
  SchneiderAPCLogo, 
  FortinetLogo, 
  IntelLogo, 
  MicrosoftLogo, 
  AppleLogo, 
  AsusLogo, 
  CanonLogo, 
  EpsonLogo, 
  BrotherLogo, 
  SophosLogo, 
  DahuaLogo, 
  UbiquitiLogo,
  WesternDigitalLogo,
  SeagateLogo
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
  const [activeCategory, setActiveCategory] = useState<'all' | 'computing' | 'networking' | 'cctv' | 'infrastructure'>('all');
  const { navigate } = useRouter();

  const marqueePartners = [
    { name: 'Dell Technologies', logo: <DellLogo className="w-7 h-7" />, tier: 'Enterprise Partner' },
    { name: 'HP Inc. & HPE', logo: <HPLogo className="w-7 h-7" />, tier: 'Gold Channel' },
    { name: 'Lenovo', logo: <LenovoLogo className="w-7 h-7" isWordmark={true} />, tier: 'Commercial PC' },
    { name: 'Cisco Systems', logo: <CiscoLogo className="w-8 h-8" />, tier: 'Premier Partner' },
    { name: 'CP PLUS', logo: <CPPlusLogo className="w-8 h-8" isWordmark={true} />, tier: 'Strategic Alliance' },
    { name: 'Hikvision', logo: <HikvisionLogo className="w-8 h-8" isWordmark={true} />, tier: 'Certified Solution' },
    { name: 'D-Link Networks', logo: <DLinkLogo className="w-8 h-8" isWordmark={true} />, tier: 'Value Partner' },
    { name: 'Schneider / APC', logo: <SchneiderAPCLogo className="w-8 h-8" isWordmark={true} />, tier: 'Data Center Power' },
    { name: 'Fortinet', logo: <FortinetLogo className="w-8 h-8" isWordmark={true} />, tier: 'Security Integrator' },
    { name: 'Intel', logo: <IntelLogo className="w-7 h-7" />, tier: 'Platform Partner' },
    { name: 'Microsoft', logo: <MicrosoftLogo className="w-8 h-8" isWordmark={true} />, tier: 'Certified Partner' },
    { name: 'Canon', logo: <CanonLogo className="w-7 h-7" />, tier: 'Printer Solutions' },
    { name: 'Epson', logo: <EpsonLogo className="w-7 h-7" />, tier: 'Imaging Partner' },
    { name: 'Sophos', logo: <SophosLogo className="w-8 h-8" isWordmark={true} />, tier: 'Cybersecurity' },
    { name: 'Ubiquiti UniFi', logo: <UbiquitiLogo className="w-8 h-8" isWordmark={true} />, tier: 'Enterprise Wi-Fi' },
    { name: 'Apple', logo: <AppleLogo className="w-7 h-7" />, tier: 'Corporate Devices' },
    { name: 'Asus', logo: <AsusLogo className="w-7 h-7" />, tier: 'Commercial PC' },
    { name: 'Dahua', logo: <DahuaLogo className="w-8 h-8" isWordmark={true} />, tier: 'Surveillance' }
  ];

  const showcasePartners: PartnerInfo[] = [
    {
      name: 'Dell Technologies',
      category: 'computing',
      tier: 'Direct Channel Partner',
      scope: 'OptiPlex Desktops, Latitude Laptops, PowerEdge Servers & OEM Spares',
      logo: <DellLogo className="w-9 h-9" />,
      accentColor: 'hover:border-blue-500/80 group-hover:bg-blue-50/50'
    },
    {
      name: 'HP Inc. & Enterprise',
      category: 'computing',
      tier: 'Authorized Partner',
      scope: 'ProDesk PCs, EliteBook Workstations, ProLiant Servers & LaserJet Printers',
      logo: <HPLogo className="w-9 h-9" />,
      accentColor: 'hover:border-cyan-500/80 group-hover:bg-cyan-50/50'
    },
    {
      name: 'Lenovo Commercial',
      category: 'computing',
      tier: 'Commercial Channel Network',
      scope: 'ThinkPad Series, ThinkCentre Desktops, ThinkStation CAD Workstations',
      logo: <LenovoLogo className="w-10 h-7" isWordmark={true} />,
      accentColor: 'hover:border-red-500/80 group-hover:bg-red-50/50'
    },
    {
      name: 'Cisco Systems',
      category: 'networking',
      tier: 'Premier Solution Integrator',
      scope: 'Catalyst Switches, Meraki Cloud Routers, Webex & Hardware Firewalls',
      logo: <CiscoLogo className="w-10 h-10" />,
      accentColor: 'hover:border-sky-500/80 group-hover:bg-sky-50/50'
    },
    {
      name: 'CP PLUS Security',
      category: 'cctv',
      tier: 'Strategic Surveillance Partner',
      scope: '4K IP Cameras, HD Dome/Bullet, 64-Ch NVRs, ANPR & Remote Cloud Video',
      logo: <CPPlusLogo className="w-11 h-7" isWordmark={true} />,
      accentColor: 'hover:border-rose-500/80 group-hover:bg-rose-50/50'
    },
    {
      name: 'Hikvision Digital',
      category: 'cctv',
      tier: 'Authorized CCTV System Integrator',
      scope: 'AcuSense AI Cameras, ColorVu Night Vision, Facial Recognition & Biometrics',
      logo: <HikvisionLogo className="w-12 h-7" isWordmark={true} />,
      accentColor: 'hover:border-red-600/80 group-hover:bg-red-50/50'
    },
    {
      name: 'D-Link Networks',
      category: 'networking',
      tier: 'Certified Cabling & Switch Partner',
      scope: 'CAT6 / CAT6A Structured Cabling, Fiber Optic Trunks & Managed PoE Switches',
      logo: <DLinkLogo className="w-11 h-7" isWordmark={true} />,
      accentColor: 'hover:border-emerald-500/80 group-hover:bg-emerald-50/50'
    },
    {
      name: 'Schneider Electric / APC',
      category: 'infrastructure',
      tier: 'Data Center Infrastructure Partner',
      scope: 'Smart-UPS Online, Floor Server Racks, High-Capacity PDUs & Surge Protection',
      logo: <SchneiderAPCLogo className="w-11 h-7" isWordmark={true} />,
      accentColor: 'hover:border-emerald-600/80 group-hover:bg-emerald-50/50'
    },
    {
      name: 'Fortinet',
      category: 'networking',
      tier: 'Security Integrator',
      scope: 'FortiGate UTM Firewalls, Secure SD-WAN, Anti-Ransomware & Zero-Trust',
      logo: <FortinetLogo className="w-11 h-7" isWordmark={true} />,
      accentColor: 'hover:border-red-500/80 group-hover:bg-red-50/50'
    },
    {
      name: 'Sophos Cybersecurity',
      category: 'networking',
      tier: 'Synchronized Security Partner',
      scope: 'XGS Firewalls, Intercept X Endpoint Protection & Managed Threat Response',
      logo: <SophosLogo className="w-11 h-7" isWordmark={true} />,
      accentColor: 'hover:border-blue-600/80 group-hover:bg-blue-50/50'
    },
    {
      name: 'Ubiquiti UniFi',
      category: 'networking',
      tier: 'Enterprise Wireless Integrator',
      scope: 'UniFi 6 Pro Access Points, Dream Machine Pro Gateways & Cloud Key',
      logo: <UbiquitiLogo className="w-11 h-7" isWordmark={true} />,
      accentColor: 'hover:border-sky-600/80 group-hover:bg-sky-50/50'
    },
    {
      name: 'Canon & Epson Imaging',
      category: 'computing',
      tier: 'Authorized Printer Partner',
      scope: 'Laser Multifunction Copiers, EcoTank Network Systems & Plotters',
      logo: (
        <div className="flex items-center space-x-1.5">
          <CanonLogo className="w-7 h-7" />
          <span className="text-slate-300 font-bold">|</span>
          <EpsonLogo className="w-7 h-7" />
        </div>
      ),
      accentColor: 'hover:border-indigo-500/80 group-hover:bg-indigo-50/50'
    }
  ];

  const filtered = activeCategory === 'all' 
    ? showcasePartners 
    : showcasePartners.filter(p => p.category === activeCategory);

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
        `/contact?service=${encodeURIComponent('Hardware Procurement (PCs/Laptops)')}&message=${encodeURIComponent(prefillMessage)}`
      );
    }
  };

  return (
    <section id="channel-partners" className="py-20 md:py-28 bg-white border-y border-slate-200/90 relative overflow-hidden">
      
      {/* Background ambient accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-50/60 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-50/60 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-primary-700 uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-primary-600 animate-ping"></span>
            <span>Authorized Channel Partnerships</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 font-display">
            Direct Alliances With Global Technology Leaders
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            N4T collaborates with world-leading OEMs to supply 100% genuine hardware, direct commercial procurement pricing, certified deployment, and manufacturer-backed on-site warranty.
          </p>
        </div>

        {/* --- Infinite Marquee Logo Ticker --- */}
        <div className="relative mb-16 overflow-hidden rounded-2xl bg-gradient-to-r from-slate-50 via-white to-slate-50 border border-slate-200/90 py-5 shadow-sm">
          {/* Subtle gradient edge fades */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none"></div>

          <div className="flex animate-marquee space-x-6 sm:space-x-8 items-center">
            {marqueePartners.concat(marqueePartners).map((partner, pIdx) => (
              <button
                type="button"
                key={pIdx}
                className="h-14 px-6 py-2.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs hover:shadow-md hover:border-blue-400 hover:scale-105 transition-all duration-200 flex items-center justify-center flex-shrink-0 cursor-pointer group"
                title={`Authorized Partner: ${partner.name}`}
                aria-label={`Inquire about ${partner.name}`}
                onClick={() => handleInquire(partner.name)}
              >
                <div className="flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                  {partner.logo}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* --- Interactive Category Filter Pills --- */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 p-1.5 bg-slate-100 rounded-2xl max-w-2xl mx-auto border border-slate-200">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition duration-200 ${activeCategory === 'all' ? 'bg-primary-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            All Partners
          </button>
          <button
            onClick={() => setActiveCategory('computing')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition duration-200 ${activeCategory === 'computing' ? 'bg-primary-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            PCs, Laptops & Print (Dell, HP, Lenovo)
          </button>
          <button
            onClick={() => setActiveCategory('networking')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition duration-200 ${activeCategory === 'networking' ? 'bg-primary-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Networking & Security (Cisco, D-Link, Fortinet)
          </button>
          <button
            onClick={() => setActiveCategory('cctv')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition duration-200 ${activeCategory === 'cctv' ? 'bg-primary-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Surveillance & AI (CP Plus, Hikvision)
          </button>
          <button
            onClick={() => setActiveCategory('infrastructure')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition duration-200 ${activeCategory === 'infrastructure' ? 'bg-primary-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Power & Racks (APC / Schneider)
          </button>
        </div>

        {/* --- Partner Grid Cards --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filtered.map((partner, index) => (
            <div 
              key={index}
              className={`bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group ${partner.accentColor}`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center min-w-[50px] min-h-[50px] transition-transform duration-300 group-hover:scale-105">
                    {partner.logo}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-primary-700 border border-blue-200">
                    {partner.tier}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors font-display">
                  {partner.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {partner.scope}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center text-[11px] font-semibold text-emerald-700">
                  <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-600 mr-1 flex-shrink-0" />
                  <span>100% Genuine OEM</span>
                </div>

                <button
                  onClick={() => handleInquire(partner.name)}
                  className="text-xs font-bold text-primary-600 hover:text-primary-700 flex items-center group-hover:translate-x-0.5 transition-transform"
                >
                  <span>Inquire Pricing</span>
                  <ArrowRightIcon className="w-3 h-3 ml-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* --- OEM Quality Assurance Banner --- */}
        <div className="rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="p-3.5 rounded-2xl bg-blue-600/30 border border-blue-400/30 text-cyan-400 flex-shrink-0">
              <ShieldIcon className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white font-display">
                Zero Grey-Market Hardware. Direct OEM Warranty Guaranteed.
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
                All laptops, desktops, servers, switches, and surveillance hardware delivered by N4T carry verifiable serial numbers, official GST tax invoices, and full manufacturer warranty support.
              </p>
            </div>
          </div>
          <div className="flex-shrink-0 w-full md:w-auto text-center md:text-right">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-slate-900 bg-white hover:bg-blue-50 hover:text-primary-600 shadow-md transition duration-200"
            >
              <span>Request Partner Price List</span>
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ChannelPartners;
