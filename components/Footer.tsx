import React from 'react';
import { Link } from '../router';
import { SITE_CONFIG } from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';
import { BrandLogoPicture } from './OptimizedImage';
import Magnet from './reactbits/Magnet';
import {
  FacebookIcon,
  YoutubeIcon,
  InstagramIcon,
  MapMarkerIcon,
  PhoneIcon,
  EnvelopeIcon,
  ClockIcon,
  WhatsAppIcon,
} from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white text-slate-600 pt-20 pb-10 border-t border-slate-200 relative">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-16">
          {/* Column 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4">
            <div className="mb-5">
              <Link to="/" className="inline-block">
                <BrandLogoPicture
                  alt="N4T - Network 4 Technologies Logo"
                  priority={false}
                  className="w-48 sm:w-56 h-auto max-h-16 md:max-h-20 object-contain"
                />
              </Link>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              Your dependable technology partner for mission-critical IT infrastructure, enterprise hardware sales, fiber networking, high-definition CCTV security, and comprehensive AMC contracts nationwide.
            </p>

            <div className="flex items-center space-x-3">
              <Magnet padding={16} strength={0.14}>
                <a
                  href={SITE_CONFIG.socialProfiles.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-blue-600 border border-slate-200 text-slate-600 hover:text-white flex items-center justify-center transition duration-200 shadow-sm"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
              </Magnet>
              <Magnet padding={16} strength={0.14}>
                <a
                  href={SITE_CONFIG.socialProfiles.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-rose-600 border border-slate-200 text-slate-600 hover:text-white flex items-center justify-center transition duration-200 shadow-sm"
                  aria-label="YouTube"
                >
                  <YoutubeIcon className="w-4 h-4" />
                </a>
              </Magnet>
              <Magnet padding={16} strength={0.14}>
                <a
                  href={SITE_CONFIG.socialProfiles.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-gradient-to-tr hover:from-amber-600 hover:via-rose-600 hover:to-purple-600 border border-slate-200 text-slate-600 hover:text-white flex items-center justify-center transition duration-200 shadow-sm"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
              </Magnet>
              <Magnet padding={16} strength={0.14}>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'footer_social' })}
                  className="w-10 h-10 rounded-xl bg-emerald-50 hover:bg-emerald-700 border border-emerald-200 text-emerald-700 hover:text-white flex items-center justify-center transition duration-200 shadow-sm"
                  aria-label="WhatsApp"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
              </Magnet>
            </div>
          </div>

          {/* Column 2: Solutions & Services (3 cols) */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-5 font-display">
              Enterprise Solutions
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/services/it-hardware-sales" className="hover:text-primary-600 transition flex items-center py-0.5">
                  <span className="text-primary-600 mr-2 font-bold" aria-hidden="true">&rsaquo;</span> Commercial Desktops &amp; Laptops
                </Link>
              </li>
              <li>
                <Link to="/services/networking-cabling" className="hover:text-primary-600 transition flex items-center py-0.5">
                  <span className="text-primary-600 mr-2 font-bold" aria-hidden="true">&rsaquo;</span> LAN, WAN &amp; Fiber Optic Cabling
                </Link>
              </li>
              <li>
                <Link to="/services/cctv-surveillance" className="hover:text-primary-600 transition flex items-center py-0.5">
                  <span className="text-primary-600 mr-2 font-bold" aria-hidden="true">&rsaquo;</span> CCTV Security &amp; Biometrics
                </Link>
              </li>
              <li>
                <Link to="/services/enterprise-amc" className="hover:text-primary-600 transition flex items-center py-0.5">
                  <span className="text-primary-600 mr-2 font-bold" aria-hidden="true">&rsaquo;</span> Comprehensive IT AMC Contracts
                </Link>
              </li>
              <li>
                <Link to="/services/on-demand-it-support" className="hover:text-primary-600 transition flex items-center py-0.5">
                  <span className="text-primary-600 mr-2 font-bold" aria-hidden="true">&rsaquo;</span> 24x7 On-Site Emergency Support
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-primary-600 transition flex items-center py-0.5">
                  <span className="text-primary-600 mr-2 font-bold" aria-hidden="true">&rsaquo;</span> All IT Services Overview
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation (2 cols) */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-5 font-display">
              Company
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/" className="hover:text-primary-600 transition inline-block py-0.5">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary-600 transition inline-block py-0.5">
                  About N4T
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-primary-600 transition inline-block py-0.5">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/#amc-calculator" className="hover:text-primary-600 transition inline-block py-0.5">
                  AMC Cost Calculator
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-primary-600 transition inline-block py-0.5">
                  Blog &amp; Guides
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary-600 transition inline-block py-0.5">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Summary (3 cols) */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-5 font-display">
              Support Desk
            </h2>
            <div className="space-y-3.5 text-sm text-slate-600">
              <div className="flex items-start">
                <MapMarkerIcon className="w-4 h-4 text-primary-600 mr-2.5 mt-0.5 flex-shrink-0" />
                <span>{SITE_CONFIG.address.display}</span>
              </div>
              <div className="flex items-start">
                <PhoneIcon className="w-4 h-4 text-primary-600 mr-2.5 mt-1.5 flex-shrink-0" />
                <div className="space-y-1">
                  {SITE_CONFIG.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      onClick={() => trackEvent('tel_click', { location: 'footer' })}
                      className="hover:text-primary-600 block font-mono font-medium py-1"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start">
                <EnvelopeIcon className="w-4 h-4 text-primary-600 mr-2.5 mt-1.5 flex-shrink-0" />
                <div className="space-y-1">
                  {SITE_CONFIG.emails.map((email) => (
                    <a key={email.href} href={email.href} className="hover:text-primary-600 block font-medium py-1">
                      {email.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start">
                <ClockIcon className="w-4 h-4 text-emerald-700 mr-2.5 mt-0.5 flex-shrink-0" />
                <span className="text-emerald-700 font-semibold">24x7 PAN India IT Support</span>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-slate-200 my-8" />

        {/* Bottom Sub-footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-slate-600 space-y-4 sm:space-y-0">
          <p suppressHydrationWarning>
            &copy; {new Date().getFullYear()} <span className="text-slate-800 font-bold">N4T - NETWORK 4 TECHNOLOGIES</span>. All rights reserved.
          </p>
          <div className="flex space-x-6 text-slate-600 font-medium">
            <Link to="/privacy-policy" className="hover:text-primary-600 transition py-1">
              Privacy Policy
            </Link>
            <Link to="/services/enterprise-amc" className="hover:text-primary-600 transition py-1">
              SLA &amp; AMC Plans
            </Link>
            <Link
              to="/contact"
              onClick={() => trackEvent('get_quote_click', { location: 'footer' })}
              className="hover:text-primary-600 transition py-1"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
