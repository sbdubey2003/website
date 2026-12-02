import React, { useState } from 'react';
import * as m from 'motion/react-m';
import { Sliders, ShieldCheck } from 'lucide-react';
import { useRouter } from '../router';
import { trackEvent } from '../utils/analytics';
import CountUp from './reactbits/CountUp';
import ShinyText from './reactbits/ShinyText';
import SpotlightCard from './reactbits/SpotlightCard';
import TiltedCard from './reactbits/TiltedCard';
import StarBorder from './reactbits/StarBorder';
import Magnet from './reactbits/Magnet';
import {
  ServerIcon,
  DesktopIcon,
  CctvIcon,
  CheckCircleIcon,
  ArrowRightIcon,
} from './Icons';

interface PresetOption {
  label: string;
  pcs: number;
  cctvs: number;
  servers: number;
}

const PRESETS: PresetOption[] = [
  { label: 'Startup Studio', pcs: 8, cctvs: 4, servers: 0 },
  { label: 'Growing SME', pcs: 25, cctvs: 12, servers: 1 },
  { label: 'Plant / Campus', pcs: 60, cctvs: 32, servers: 2 },
];

const AMCCalculator: React.FC = () => {
  const [pcs, setPcs] = useState(15);
  const [cctvs, setCctvs] = useState(8);
  const [servers, setServers] = useState(1);
  const [planType, setPlanType] = useState<'standard' | 'comprehensive'>('comprehensive');
  const { navigate } = useRouter();

  // Calculation formula for Indian enterprise AMC
  const baseRatePerPC = planType === 'comprehensive' ? 3200 : 1600;
  const baseRatePerCCTV = planType === 'comprehensive' ? 1200 : 750;
  const baseRatePerServer = planType === 'comprehensive' ? 8500 : 4500;

  const pcSubtotal = pcs * baseRatePerPC;
  const cctvSubtotal = cctvs * baseRatePerCCTV;
  const serverSubtotal = servers * baseRatePerServer;
  const totalEstimate = pcSubtotal + cctvSubtotal + serverSubtotal;
  const monthlyEstimate = Math.round(totalEstimate / 12);

  const handleApplyEstimate = () => {
    const prefillMessage = `Hi N4T Team, I generated an AMC estimate for: ${pcs} PCs, ${cctvs} CCTV Cameras, and ${servers} Servers under the ${planType.toUpperCase()} plan (Est: ₹${totalEstimate.toLocaleString('en-IN')}/yr). Please provide official commercial quotation.`;
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
      window.dispatchEvent(
        new CustomEvent('n4t-prefill-quote', {
          detail: { service: 'IT AMC Support', message: prefillMessage },
        })
      );
    } else {
      navigate(
        `/contact?service=${encodeURIComponent('IT AMC Support')}&message=${encodeURIComponent(prefillMessage)}`
      );
    }
  };

  const applyPreset = (preset: PresetOption) => {
    setPcs(preset.pcs);
    setCctvs(preset.cctvs);
    setServers(preset.servers);
  };

  return (
    <section id="amc-calculator" className="py-24 bg-white border-y border-slate-200 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-xs font-bold text-cyan-800 uppercase tracking-widest mb-4">
            <Sliders className="w-3.5 h-3.5 text-cyan-700" aria-hidden="true" />
            <ShinyText speed={4.5}>Interactive Cost Estimator</ShinyText>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 font-display">
            Calculate Your IT AMC Investment
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Get an instant commercial estimate tailored to your company&apos;s computer workstations, surveillance feeds, and server infrastructure.
          </p>
        </div>

        <div className="max-w-5xl mx-auto bg-slate-50 border border-slate-200/90 rounded-3xl p-5 sm:p-9 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Controls */}
            <SpotlightCard
              spotlightColor="rgba(37, 99, 235, 0.08)"
              className="lg:col-span-7 space-y-5 rounded-2xl"
            >
              {/* Quick Office Presets */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Quick Office Presets
                  </span>
                  <span className="text-[11px] font-medium text-slate-500">
                    One-click benchmark templates
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {PRESETS.map((preset) => {
                    const active =
                      pcs === preset.pcs && cctvs === preset.cctvs && servers === preset.servers;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        aria-pressed={active}
                        onClick={() => applyPreset(preset)}
                        className={`text-left px-3 py-2.5 rounded-xl border transition text-xs cursor-pointer ${
                          active
                            ? 'bg-blue-50 border-primary-600 text-primary-800 shadow-sm'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300'
                        }`}
                      >
                        <div className="font-bold flex items-center justify-between">
                          <span>{preset.label}</span>
                          {active && (
                            <span className="w-1.5 h-1.5 rounded-full bg-primary-600" aria-hidden="true" />
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                          {preset.pcs} PC · {preset.cctvs} Cam · {preset.servers} Srv
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Plan Type Selector with shared layout pill & non-color indicator */}
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2.5">
                  Select Coverage Model
                </span>
                <div
                  role="tablist"
                  aria-label="AMC Coverage Model"
                  className="grid grid-cols-2 gap-2 p-1.5 bg-slate-200/75 border border-slate-300/80 rounded-2xl"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={planType === 'standard'}
                    onClick={() => setPlanType('standard')}
                    className={`relative py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition border-2 cursor-pointer ${
                      planType === 'standard'
                        ? 'text-slate-900 border-primary-600'
                        : 'text-slate-600 hover:text-slate-900 border-transparent'
                    }`}
                  >
                    {planType === 'standard' && (
                      <m.span
                        layoutId="amc-plan-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-[10px] bg-white shadow-sm"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">Non-Comprehensive (Labor)</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={planType === 'comprehensive'}
                    onClick={() => setPlanType('comprehensive')}
                    className={`relative py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition border-2 cursor-pointer ${
                      planType === 'comprehensive'
                        ? 'text-white border-blue-900/30'
                        : 'text-slate-600 hover:text-slate-900 border-transparent'
                    }`}
                  >
                    {planType === 'comprehensive' && (
                      <m.span
                        layoutId="amc-plan-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-[10px] bg-gradient-to-r from-primary-600 to-indigo-600 shadow-md"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">Comprehensive (With Parts)</span>
                  </button>
                </div>
              </div>

              {/* Slider 1: PCs / Laptops */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
                <div className="flex justify-between items-center mb-3">
                  <label htmlFor="amc-pcs-range" className="flex items-center text-sm font-bold text-slate-800 cursor-pointer">
                    <DesktopIcon className="w-4 h-4 mr-2 text-primary-600" />
                    Desktops &amp; Laptops Count
                  </label>
                  <span className="text-lg font-black text-primary-600 font-mono">
                    {pcs} Units
                  </span>
                </div>
                <input
                  id="amc-pcs-range"
                  type="range"
                  min="2"
                  max="100"
                  value={pcs}
                  onChange={(e) => setPcs(parseInt(e.target.value, 10))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                />
                <div className="flex justify-between text-[11px] text-slate-600 mt-2 font-mono">
                  <span>2 PCs</span>
                  <span>50 PCs</span>
                  <span>100+ PCs</span>
                </div>
              </div>

              {/* Slider 2: CCTV Cameras */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
                <div className="flex justify-between items-center mb-3">
                  <label htmlFor="amc-cctv-range" className="flex items-center text-sm font-bold text-slate-800 cursor-pointer">
                    <CctvIcon className="w-4 h-4 mr-2 text-emerald-700" />
                    CCTV Surveillance Cameras
                  </label>
                  <span className="text-lg font-black text-emerald-700 font-mono">
                    {cctvs} Cameras
                  </span>
                </div>
                <input
                  id="amc-cctv-range"
                  type="range"
                  min="0"
                  max="64"
                  value={cctvs}
                  onChange={(e) => setCctvs(parseInt(e.target.value, 10))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <div className="flex justify-between text-[11px] text-slate-600 mt-2 font-mono">
                  <span>0 Cameras</span>
                  <span>32 Cameras</span>
                  <span>64 Cameras</span>
                </div>
              </div>

              {/* Slider 3: Servers / Racks */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
                <div className="flex justify-between items-center mb-3">
                  <label htmlFor="amc-servers-range" className="flex items-center text-sm font-bold text-slate-800 cursor-pointer">
                    <ServerIcon className="w-4 h-4 mr-2 text-indigo-600" />
                    Server &amp; Network Racks
                  </label>
                  <span className="text-lg font-black text-indigo-600 font-mono">
                    {servers} Racks
                  </span>
                </div>
                <input
                  id="amc-servers-range"
                  type="range"
                  min="0"
                  max="10"
                  value={servers}
                  onChange={(e) => setServers(parseInt(e.target.value, 10))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="flex justify-between text-[11px] text-slate-600 mt-2 font-mono">
                  <span>0 Servers</span>
                  <span>5 Racks</span>
                  <span>10 Racks</span>
                </div>
              </div>
            </SpotlightCard>

            {/* Right Summary Card wrapped in TiltedCard */}
            <div className="lg:col-span-5 flex flex-col">
              <TiltedCard rotateAmplitude={5} scaleOnHover={1.012} className="h-full flex-1">
                <div className="rounded-3xl p-6 sm:p-7 bg-gradient-to-br from-blue-700 via-primary-700 to-indigo-800 text-white shadow-xl flex flex-col justify-between h-full relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-cyan-400/20 blur-3xl"
                  />

                  <div>
                    <div className="flex items-center justify-between pb-4 border-b border-white/15">
                      <span className="text-xs uppercase font-extrabold tracking-wider text-blue-100">
                        Estimated AMC Package
                      </span>
                      <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/20 text-white border border-white/30">
                        <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                        <span>{planType === 'comprehensive' ? 'With Spares' : 'Labor SLA'}</span>
                      </span>
                    </div>

                    <div className="my-5">
                      <div className="text-xs text-blue-100 mb-1">Starting from approx.</div>
                      <div className="flex items-baseline space-x-1.5">
                        <span className="text-4xl sm:text-5xl font-extrabold text-white font-display tracking-tight">
                          ₹<CountUp to={totalEstimate} duration={450} />
                        </span>
                        <span className="text-xs text-blue-100 font-medium">/ year</span>
                      </div>
                      <div className="mt-1.5 text-xs font-mono text-cyan-200">
                        ~ ₹<CountUp to={monthlyEstimate} duration={400} /> / month effective budget
                      </div>
                      <p className="text-[11px] text-blue-100 mt-2">
                        *Taxes extra. Final quote varies based on hardware age &amp; on-site SLA requirements.
                      </p>
                    </div>

                    {/* Itemized Breakdown */}
                    <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 mb-5 text-xs space-y-1.5 font-mono">
                      <div className="flex justify-between text-blue-50">
                        <span>{pcs} Workstations × ₹{baseRatePerPC.toLocaleString('en-IN')}</span>
                        <span className="font-bold">₹{pcSubtotal.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-blue-50">
                        <span>{cctvs} Cameras × ₹{baseRatePerCCTV.toLocaleString('en-IN')}</span>
                        <span className="font-bold">₹{cctvSubtotal.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-blue-50">
                        <span>{servers} Server Racks × ₹{baseRatePerServer.toLocaleString('en-IN')}</span>
                        <span className="font-bold">₹{serverSubtotal.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-white/15 text-xs text-blue-50">
                      <div className="flex items-center">
                        <CheckCircleIcon className="w-4 h-4 text-emerald-300 mr-2 flex-shrink-0" />
                        <span>Monthly scheduled preventive health checkups</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircleIcon className="w-4 h-4 text-emerald-300 mr-2 flex-shrink-0" />
                        <span>Guaranteed &lt; 2-4 hours response time SLA</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircleIcon className="w-4 h-4 text-emerald-300 mr-2 flex-shrink-0" />
                        <span>Unlimited emergency on-site engineer visits</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircleIcon className="w-4 h-4 text-emerald-300 mr-2 flex-shrink-0" />
                        <span>24x7 remote helpdesk &amp; instant screen sharing</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/15">
                    <Magnet className="w-full" padding={24} strength={0.12}>
                      <StarBorder
                        color="#67e8f9"
                        speed="4.5s"
                        thickness={2}
                        className="w-full rounded-xl"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            trackEvent('get_quote_click', { location: 'amc_calculator' });
                            handleApplyEstimate();
                          }}
                          className="group w-full py-3.5 px-6 rounded-[10px] text-sm font-bold text-slate-900 bg-white hover:bg-blue-50 shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer"
                        >
                          <span className="text-slate-900 font-extrabold group-hover:text-primary-700 transition-colors">
                            Request Official Quotation
                          </span>
                          <ArrowRightIcon className="w-4 h-4 text-primary-600 group-hover:text-primary-700 transform group-hover:translate-x-1 transition-all" />
                        </button>
                      </StarBorder>
                    </Magnet>
                  </div>
                </div>
              </TiltedCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AMCCalculator;
