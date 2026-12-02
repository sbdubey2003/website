import React, { useState } from 'react';
import * as m from 'motion/react-m';
import { Bot } from 'lucide-react';
import { Link } from '../router';
import { trackEvent } from '../utils/analytics';
import DotGrid from './reactbits/DotGrid';
import BlurText from './reactbits/BlurText';
import GradientText from './reactbits/GradientText';
import ShinyText from './reactbits/ShinyText';
import DecryptedText from './reactbits/DecryptedText';
import CountUp from './reactbits/CountUp';
import TiltedCard from './reactbits/TiltedCard';
import StarBorder from './reactbits/StarBorder';
import Magnet from './reactbits/Magnet';
import AnimatedList from './reactbits/AnimatedList';
import {
  BoltIcon,
  RupeeIcon,
  ShieldIcon,
  ServerIcon,
  NetworkWiredIcon,
  CctvIcon,
  CheckCircleIcon,
  ArrowRightIcon,
} from './Icons';

const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'network' | 'surveillance' | 'amc'>('network');

  const tabMeta = {
    network: {
      label: 'Networking',
      route: '/services/networking-cabling',
      cta: 'Explore Networking & Fiber',
      rows: [
        {
          title: 'Core Switch & Gateway',
          sub: '10 Gbps SFP+ Uplink Active',
          badge: 'ONLINE',
          badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          iconBg: 'bg-blue-100 text-primary-600',
          icon: <NetworkWiredIcon className="w-5 h-5" />,
        },
        {
          title: 'Next-Gen UTM Firewall',
          sub: '0 Threat Incursions | 100% Protected',
          badge: 'ARMED',
          badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          iconBg: 'bg-cyan-100 text-cyan-700',
          icon: <ShieldIcon className="w-5 h-5" />,
        },
        {
          title: 'Server Rack Cluster',
          sub: 'Load: 24% | Temp: 21°C Optimal',
          badge: 'OPTIMAL',
          badgeClass: 'bg-blue-100 text-blue-800 border-blue-200',
          iconBg: 'bg-indigo-100 text-indigo-700',
          icon: <ServerIcon className="w-5 h-5" />,
        },
      ],
    },
    surveillance: {
      label: 'CCTV Feeds',
      route: '/services/cctv-surveillance',
      cta: 'Explore IP CCTV & Biometrics',
      rows: [
        {
          title: '4K IP Dome & Bullet Array',
          sub: '32/32 Cameras Recording in 4K',
          badge: 'REC',
          badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          iconBg: 'bg-emerald-100 text-emerald-700',
          icon: <CctvIcon className="w-5 h-5" />,
        },
        {
          title: 'AI Perimeter Intrusion',
          sub: 'Smart Vehicle & Human Detection',
          badge: 'ACTIVE',
          badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          iconBg: 'bg-amber-100 text-amber-700',
          icon: <ShieldIcon className="w-5 h-5" />,
        },
        {
          title: '64-Channel NVR Storage',
          sub: '45 Days RAID Cloud & Local Backup',
          badge: 'SYNCED',
          badgeClass: 'bg-blue-100 text-blue-800 border-blue-200',
          iconBg: 'bg-blue-100 text-blue-700',
          icon: <ServerIcon className="w-5 h-5" />,
        },
      ],
    },
    amc: {
      label: 'AMC Status',
      route: '/services/enterprise-amc',
      cta: 'View Enterprise AMC Plans',
      rows: [
        {
          title: 'Comprehensive AMC Plan',
          sub: 'Monthly Preventive Audit Done',
          badge: 'ACTIVE',
          badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          iconBg: 'bg-emerald-100 text-emerald-700',
          icon: <CheckCircleIcon className="w-5 h-5" />,
        },
        {
          title: 'Rapid On-Site Support',
          sub: 'Engineer Dispatched within 45 mins',
          badge: 'READY',
          badgeClass: 'bg-blue-100 text-blue-800 border-blue-200',
          iconBg: 'bg-cyan-100 text-cyan-700',
          icon: <BoltIcon className="w-5 h-5" />,
        },
        {
          title: 'Parts Replacement Coverage',
          sub: '100% Genuine OEM Spares Guaranteed',
          badge: 'COVERED',
          badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          iconBg: 'bg-amber-100 text-amber-700',
          icon: <RupeeIcon className="w-5 h-5" />,
        },
      ],
    },
  } as const;

  const activeData = tabMeta[activeTab];

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-gradient-to-b from-white via-blue-50/35 to-slate-50 text-slate-900 overflow-hidden"
    >
      {/* Interactive ReactBits DotGrid Backdrop */}
      <DotGrid dotSize={2} gap={30} baseColor="#cbd5e1" activeColor="#2563eb" proximity={135} />

      {/* Soft ambient background glows */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 -left-40 w-96 h-96 bg-blue-400/15 rounded-full blur-[100px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/3 -right-40 w-96 h-96 bg-cyan-400/15 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Column: Hero Content */}
          <div className="w-full lg:w-7/12 text-left">
            {/* Trust badge with ReactBits ShinyText */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-blue-200/90 text-xs font-semibold text-slate-700 mb-6 shadow-sm backdrop-blur-xs">
              <span className="flex h-2 w-2 relative" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <ShinyText text="Certified Enterprise IT Infrastructure Partner" className="font-bold" />
              <span className="text-slate-300" aria-hidden="true">
                &bull;
              </span>
              <span className="text-primary-700 font-bold font-mono">PAN-INDIA</span>
            </div>

            {/* Headline with ReactBits BlurText + GradientText */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] mb-6 font-display text-slate-900">
              <BlurText text="Enterprise IT Solutions" delay={40} /> <br className="hidden sm:inline" />
              <BlurText text="Engineered For" delay={50} /> <br />
              <GradientText>Zero Downtime.</GradientText>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 mb-8 max-w-2xl leading-relaxed">
              From corporate hardware provisioning and structured fiber networking to AI-driven CCTV surveillance and 24x7 AMC maintenance—N4T powers seamless digital infrastructure for growing enterprises across Faridabad, Delhi NCR &amp; India.
            </p>

            {/* CTA Buttons with StarBorder + Magnet */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Magnet strength={0.16}>
                <StarBorder color="#38bdf8" className="shadow-xl shadow-blue-500/20">
                  <Link
                    to="/contact"
                    onClick={() => trackEvent('get_quote_click', { location: 'hero_primary' })}
                    className="inline-flex items-center justify-center px-8 py-4 rounded-[14px] text-base font-bold text-white bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 transition duration-200 group"
                  >
                    <span>Request Free IT Assessment</span>
                    <ArrowRightIcon className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </StarBorder>
              </Magnet>

              <Link
                to="/services"
                className="inline-flex items-center justify-center px-7 py-4 rounded-2xl text-base font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 shadow-sm hover:border-primary-500 hover:text-primary-700 transition duration-200"
              >
                Explore Solutions
              </Link>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-n4t-chatbot'))}
                className="inline-flex items-center justify-center px-6 py-4 rounded-2xl text-base font-bold text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200/90 shadow-sm hover:shadow transition duration-200 group cursor-pointer"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 mr-2.5" aria-hidden="true"></span>
                <span>Ask N4T AI Bot</span>
                <Bot className="w-5 h-5 ml-2 text-blue-700" aria-hidden="true" />
              </button>
            </div>

            {/* Quick Metrics bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-slate-200/90">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
                  <CountUp from={500} to={500} suffix="+" />
                </div>
                <div className="text-xs text-slate-600 font-semibold mt-0.5">Corporate Clients</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-primary-700 font-display">
                  <CountUp from={99.9} to={99.9} decimals={1} suffix="%" />
                </div>
                <div className="text-xs text-slate-600 font-semibold mt-0.5">Network Uptime</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
                  <DecryptedText text="< 2 Hrs" animateOn="hover" />
                </div>
                <div className="text-xs text-slate-600 font-semibold mt-0.5">Emergency SLA</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 font-display">24x7</div>
                <div className="text-xs text-slate-600 font-semibold mt-0.5">Dedicated Support</div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Operations Dashboard inside ReactBits TiltedCard */}
          <div className="w-full lg:w-5/12">
            <TiltedCard rotateAmplitude={3.5} scaleOnHover={1.01}>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-3xl blur-xl opacity-20"
                />

                <div className="relative bg-white/95 border border-slate-200/90 rounded-3xl shadow-2xl shadow-blue-500/10 p-6 backdrop-blur-xl">
                  {/* Window header */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                    <div className="flex items-center space-x-2" aria-hidden="true">
                      <div className="w-3 h-3 rounded-full bg-rose-400"></div>
                      <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                      <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                    </div>
                    <div className="text-xs font-mono text-slate-600 font-semibold flex items-center">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse" aria-hidden="true"></span>
                      <DecryptedText text="N4T Command Hub v4.2" animateOn="hover" />
                    </div>
                    <div className="text-[11px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-mono font-bold">
                      LIVE
                    </div>
                  </div>

                  {/* Accessible Dashboard Tab Selector with Sliding Motion Pill */}
                  <div
                    role="tablist"
                    aria-label="Operations Hub Preview"
                    className="grid grid-cols-3 gap-1.5 mt-4 p-1.5 bg-slate-100 rounded-xl border border-slate-200/70"
                  >
                    {(['network', 'surveillance', 'amc'] as const).map((tabKey) => {
                      const isSelected = activeTab === tabKey;
                      return (
                        <button
                          key={tabKey}
                          type="button"
                          role="tab"
                          id={`hero-tab-${tabKey}`}
                          aria-selected={isSelected}
                          onClick={() => setActiveTab(tabKey)}
                          className={`relative py-2 px-2.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                            isSelected ? 'text-primary-700' : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {isSelected && (
                            <m.span
                              layoutId="hero-command-tab"
                              className="absolute inset-0 bg-white rounded-lg shadow-sm border-b-2 border-primary-600"
                              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                            />
                          )}
                          <span className="relative z-10">{tabMeta[tabKey].label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Dynamic Content with ReactBits AnimatedList */}
                  <div
                    role="tabpanel"
                    aria-labelledby={`hero-tab-${activeTab}`}
                    className="mt-5"
                  >
                    <AnimatedList key={activeTab} className="space-y-3">
                      {activeData.rows.map((row) => (
                        <div
                          key={row.title}
                          className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between hover:border-blue-300 hover:bg-white transition-colors"
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-lg ${row.iconBg}`}>{row.icon}</div>
                            <div>
                              <div className="text-sm font-bold text-slate-900">{row.title}</div>
                              <div className="text-xs text-slate-600">{row.sub}</div>
                            </div>
                          </div>
                          <span
                            className={`px-2.5 py-1 text-[11px] font-bold rounded-full border ${row.badgeClass}`}
                          >
                            {row.badge}
                          </span>
                        </div>
                      ))}
                    </AnimatedList>
                  </div>

                  {/* Footer callout in frame */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                    <span className="flex items-center font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mr-2" aria-hidden="true"></span>
                      SLA Response: 14 mins avg
                    </span>
                    <Link to={activeData.route} className="text-primary-700 font-bold hover:underline">
                      {activeData.cta} &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </TiltedCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
