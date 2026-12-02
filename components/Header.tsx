import React, { useState, useEffect, useRef } from 'react';
import { Bot, Search, ArrowRight, Menu, X, ChevronDown } from 'lucide-react';
import { Link, useRouter } from '../router';
import { SITE_CONFIG } from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';
import { BrandLogoPicture } from './OptimizedImage';
import Magnet from './reactbits/Magnet';
import {
  NetworkWiredIcon,
  DesktopIcon,
  CctvIcon,
  ServerIcon,
  ToolsIcon,
  PhoneIcon,
  WhatsAppIcon,
} from './Icons';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesMenuOpen, setIsServicesMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { pathname } = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsServicesMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsServicesMenuOpen(false);
        setIsMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsServicesMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const isRouteActive = (targetPath: string) => {
    if (targetPath === '/') return pathname === '/';
    if (targetPath === '/services') return pathname === '/services' || pathname.startsWith('/services/');
    if (targetPath === '/blog') return pathname === '/blog' || pathname.startsWith('/blog/');
    return pathname === targetPath;
  };

  const navLinkClass = (active: boolean) =>
    `relative px-3 xl:px-3.5 py-2 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
      active
        ? 'text-primary-700 bg-blue-50/90 border border-blue-200/80'
        : 'text-slate-700 hover:text-primary-600 hover:bg-slate-100 border border-transparent'
    }`;

  const serviceItems = [
    {
      path: '/services/it-hardware-sales',
      title: 'IT Hardware Sales',
      desc: 'Desktops, Laptops, Workstations & Printers',
      icon: <DesktopIcon className="w-5 h-5 text-blue-600" />,
      badge: 'Genuine OEM',
    },
    {
      path: '/services/networking-cabling',
      title: 'Networking & Cabling',
      desc: 'Firewalls, Routers, Racks & Enterprise Wi-Fi',
      icon: <NetworkWiredIcon className="w-5 h-5 text-cyan-600" />,
      badge: 'High Speed',
    },
    {
      path: '/services/cctv-surveillance',
      title: 'CCTV Surveillance',
      desc: 'AI IP Cameras, NVR/DVR & Remote Monitoring',
      icon: <CctvIcon className="w-5 h-5 text-emerald-600" />,
      badge: '24/7 Security',
    },
    {
      path: '/services/on-demand-it-support',
      title: 'On-Demand IT Support',
      desc: 'Hardware repair, OS, troubleshooting & SLA',
      icon: <ToolsIcon className="w-5 h-5 text-amber-600" />,
      badge: 'Fast SLA',
    },
    {
      path: '/services/enterprise-amc',
      title: 'Enterprise AMC Support',
      desc: 'Comprehensive annual maintenance contracts',
      icon: <ServerIcon className="w-5 h-5 text-indigo-600" />,
      badge: 'Proactive',
    },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top emergency hotline bar */}
      <div
        className={`hidden md:block bg-slate-100/95 text-slate-600 text-[11px] py-1 px-4 border-b border-slate-200 transition-opacity duration-300 ${
          isScrolled ? 'opacity-0 h-0 overflow-hidden py-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <span className="flex items-center text-emerald-700 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse" aria-hidden="true"></span>
              24x7 Pan-India IT Support &amp; Emergency Service
            </span>
            <span className="text-slate-300" aria-hidden="true">|</span>
            <span className="text-slate-500 font-medium">Faridabad, Delhi NCR &amp; Across India</span>
          </div>
          <div className="flex items-center space-x-5 font-medium">
            <a
              href={SITE_CONFIG.phones[0].href}
              onClick={() => trackEvent('tel_click', { location: 'header_top' })}
              className="flex items-center text-slate-700 hover:text-primary-600 transition"
            >
              <PhoneIcon className="w-3 h-3 mr-1 text-primary-600" />
              <span>{SITE_CONFIG.phones[0].display}</span>
            </a>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'header_top' })}
              className="flex items-center text-emerald-700 hover:text-emerald-800 transition"
            >
              <WhatsAppIcon className="w-3 h-3 mr-1" />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>
      </div>

      <div
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-md border-b border-slate-200/90 py-1'
            : 'bg-white/90 backdrop-blur-md border-b border-slate-200/60 py-1.5'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center gap-2">
            {/* Logo */}
            <Link to="/" className="flex items-center group py-0.5 flex-shrink-0">
              <BrandLogoPicture
                alt="N4T - Network 4 Technologies Logo"
                priority={true}
                className="w-32 sm:w-40 md:w-44 xl:w-48 h-auto max-h-12 sm:max-h-13 object-contain transition-transform duration-200 group-hover:scale-105"
              />
            </Link>

            {/* Desktop Navigation Links */}
            <nav aria-label="Primary Navigation" className="hidden lg:flex items-center space-x-1">
              <Link
                to="/"
                aria-current={isRouteActive('/') ? 'page' : undefined}
                className={navLinkClass(isRouteActive('/'))}
              >
                <span>Home</span>
                {isRouteActive('/') && (
                  <span aria-hidden="true" className="absolute left-3 right-3 bottom-1 h-0.5 rounded-full bg-primary-600" />
                )}
              </Link>

              {/* Services Dropdown */}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setIsServicesMenuOpen(true)}
                onMouseLeave={() => setIsServicesMenuOpen(false)}
                onFocus={() => setIsServicesMenuOpen(true)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setIsServicesMenuOpen(false);
                  }
                }}
              >
                <Link
                  to="/services"
                  aria-current={isRouteActive('/services') ? 'page' : undefined}
                  aria-haspopup="true"
                  aria-expanded={isServicesMenuOpen}
                  className={`${navLinkClass(isRouteActive('/services'))} inline-flex items-center gap-1.5`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-500 transform transition-transform duration-200 ${
                      isServicesMenuOpen ? 'rotate-180 text-primary-600' : ''
                    }`}
                    aria-hidden="true"
                  />
                  {isRouteActive('/services') && (
                    <span aria-hidden="true" className="absolute left-3 right-3 bottom-1 h-0.5 rounded-full bg-primary-600" />
                  )}
                </Link>

                {/* Dropdown Menu */}
                <div
                  id="desktop-services-menu"
                  className={`absolute top-full left-0 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 p-3 mt-2 transition-all duration-200 ${
                    isServicesMenuOpen
                      ? 'opacity-100 translate-y-0 pointer-events-auto visible'
                      : 'opacity-0 translate-y-2 pointer-events-none invisible'
                  }`}
                >
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider px-3 py-1 mb-1">
                    Enterprise Capabilities
                  </div>
                  <div className="space-y-1">
                    {serviceItems.map((item) => {
                      const itemActive = pathname === item.path;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          aria-current={itemActive ? 'page' : undefined}
                          onClick={() => setIsServicesMenuOpen(false)}
                          className={`flex items-start p-2.5 rounded-xl transition group ${
                            itemActive ? 'bg-blue-50 border border-blue-200/80' : 'hover:bg-blue-50/70'
                          }`}
                        >
                          <div className="p-2 rounded-lg bg-slate-100 group-hover:bg-blue-100 mr-3 transition">
                            {item.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-bold text-slate-800 group-hover:text-primary-600 transition">
                                {item.title}
                              </span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold">
                                {item.badge}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 truncate mt-0.5">{item.desc}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="mt-2 pt-2 border-t border-slate-100 px-3 flex justify-between items-center text-xs">
                    <span className="text-slate-500">Custom business setups?</span>
                    <Link
                      to="/contact"
                      onClick={() => setIsServicesMenuOpen(false)}
                      className="text-primary-700 font-bold hover:underline"
                    >
                      Inquire now &rarr;
                    </Link>
                  </div>
                </div>
              </div>

              <Link
                to="/about"
                aria-current={isRouteActive('/about') ? 'page' : undefined}
                className={navLinkClass(isRouteActive('/about'))}
              >
                <span>About</span>
                {isRouteActive('/about') && (
                  <span aria-hidden="true" className="absolute left-3 right-3 bottom-1 h-0.5 rounded-full bg-primary-600" />
                )}
              </Link>

              <Link to="/#amc-calculator" className={navLinkClass(false)}>
                <span>AMC Estimator</span>
              </Link>

              <Link
                to="/blog"
                aria-current={isRouteActive('/blog') ? 'page' : undefined}
                className={navLinkClass(isRouteActive('/blog'))}
              >
                <span>Blog</span>
                {isRouteActive('/blog') && (
                  <span aria-hidden="true" className="absolute left-3 right-3 bottom-1 h-0.5 rounded-full bg-primary-600" />
                )}
              </Link>

              <Link
                to="/contact"
                aria-current={isRouteActive('/contact') ? 'page' : undefined}
                className={navLinkClass(isRouteActive('/contact'))}
              >
                <span>Contact</span>
                {isRouteActive('/contact') && (
                  <span aria-hidden="true" className="absolute left-3 right-3 bottom-1 h-0.5 rounded-full bg-primary-600" />
                )}
              </Link>
            </nav>

            {/* Right Quick Action Buttons */}
            <div className="hidden lg:flex items-center space-x-2 xl:space-x-2.5 flex-shrink-0">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-n4t-search'))}
                aria-label="Quick search services and guides (Ctrl+K)"
                title="Quick Search (Ctrl+K)"
                className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-full text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 transition whitespace-nowrap"
              >
                <Search className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                <span className="hidden xl:inline">Search</span>
                <kbd className="hidden xl:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white border border-slate-200 rounded text-slate-500">
                  ⌘K
                </kbd>
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-n4t-chatbot'))}
                className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-full text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 shadow-sm transition hover:scale-105 whitespace-nowrap"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true"></span>
                <Bot className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                <span>AI Assistant</span>
              </button>

              <Magnet padding={30} strength={0.14}>
                <Link
                  to="/contact"
                  onClick={() => trackEvent('get_quote_click', { location: 'header_desktop' })}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 shadow-md shadow-blue-500/20 hover:shadow-lg transition duration-200 whitespace-nowrap"
                >
                  <span>Get Quote</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
                </Link>
              </Magnet>
            </div>

            {/* Mobile Controls */}
            <div className="lg:hidden flex items-center space-x-2">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-n4t-search'))}
                aria-label="Open quick search"
                className="p-2.5 rounded-xl text-slate-700 hover:text-slate-900 bg-slate-100 border border-slate-200"
              >
                <Search className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2.5 rounded-xl text-slate-700 hover:text-slate-900 bg-slate-100 border border-slate-200"
                aria-label="Toggle Navigation"
                aria-expanded={isMenuOpen}
                aria-controls="mobile-nav-drawer"
              >
                {isMenuOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Drawer Menu */}
          {isMenuOpen && (
            <div id="mobile-nav-drawer" className="lg:hidden mt-3 p-4 bg-white border border-slate-200 rounded-2xl shadow-xl">
              <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
                <Link
                  to="/"
                  aria-current={isRouteActive('/') ? 'page' : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-2.5 text-sm font-bold rounded-lg ${
                    isRouteActive('/')
                      ? 'bg-blue-50 text-primary-700 border-l-4 border-primary-600'
                      : 'text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  Home
                </Link>

                {/* Mobile Services Accordion */}
                <div>
                  <button
                    type="button"
                    onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                    className={`w-full flex justify-between items-center px-4 py-2.5 text-sm font-bold rounded-lg ${
                      isRouteActive('/services')
                        ? 'bg-blue-50 text-primary-700 border-l-4 border-primary-600'
                        : 'text-slate-800 hover:bg-slate-100'
                    }`}
                    aria-expanded={isMobileServicesOpen}
                  >
                    <span>Our Services</span>
                    <ChevronDown
                      className={`w-4 h-4 transform transition-transform ${
                        isMobileServicesOpen ? 'rotate-180 text-primary-600' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isMobileServicesOpen && (
                    <div className="ml-3 pl-3 border-l-2 border-slate-200 space-y-1 py-1">
                      <Link
                        to="/services"
                        aria-current={pathname === '/services' ? 'page' : undefined}
                        onClick={() => setIsMenuOpen(false)}
                        className="block px-3 py-2 text-xs font-bold text-primary-700 rounded-md hover:bg-slate-50"
                      >
                        All Services Overview
                      </Link>
                      {serviceItems.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          aria-current={pathname === item.path ? 'page' : undefined}
                          onClick={() => setIsMenuOpen(false)}
                          className={`block px-3 py-2 text-xs font-semibold rounded-md ${
                            pathname === item.path
                              ? 'bg-blue-50 text-primary-700'
                              : 'text-slate-600 hover:text-primary-600 hover:bg-slate-50'
                          }`}
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  to="/about"
                  aria-current={isRouteActive('/about') ? 'page' : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-2.5 text-sm font-bold rounded-lg ${
                    isRouteActive('/about')
                      ? 'bg-blue-50 text-primary-700 border-l-4 border-primary-600'
                      : 'text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  About N4T
                </Link>

                <Link
                  to="/#amc-calculator"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-4 py-2.5 text-sm font-bold text-slate-800 rounded-lg hover:bg-slate-100"
                >
                  AMC Estimator
                </Link>

                <Link
                  to="/blog"
                  aria-current={isRouteActive('/blog') ? 'page' : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-2.5 text-sm font-bold rounded-lg ${
                    isRouteActive('/blog')
                      ? 'bg-blue-50 text-primary-700 border-l-4 border-primary-600'
                      : 'text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  Blog &amp; Guides
                </Link>

                <Link
                  to="/contact"
                  aria-current={isRouteActive('/contact') ? 'page' : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-2.5 text-sm font-bold rounded-lg ${
                    isRouteActive('/contact')
                      ? 'bg-blue-50 text-primary-700 border-l-4 border-primary-600'
                      : 'text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  Contact &amp; Support
                </Link>

                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      window.dispatchEvent(new CustomEvent('open-n4t-chatbot'));
                    }}
                    className="w-full flex items-center justify-center space-x-2 bg-blue-50 border border-blue-200 text-blue-700 font-bold py-2.5 px-4 rounded-xl shadow-sm"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true"></span>
                    <Bot className="w-4 h-4 text-blue-700" aria-hidden="true" />
                    <span>Chat with N4T AI Assistant</span>
                  </button>

                  <Link
                    to="/contact"
                    onClick={() => {
                      setIsMenuOpen(false);
                      trackEvent('get_quote_click', { location: 'header_mobile' });
                    }}
                    className="w-full text-center block bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-bold py-3 px-6 rounded-xl shadow-md"
                  >
                    Get Free Quote
                  </Link>
                  <div className="flex justify-around items-center mt-3 text-xs text-slate-600">
                    <a
                      href={SITE_CONFIG.phones[0].href}
                      onClick={() => trackEvent('tel_click', { location: 'header_mobile' })}
                      className="flex items-center text-primary-700 font-semibold py-1.5"
                    >
                      <PhoneIcon className="w-3.5 h-3.5 mr-1" />
                      {SITE_CONFIG.phones[0].display}
                    </a>
                    <a
                      href={SITE_CONFIG.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('whatsapp_click', { location: 'header_mobile' })}
                      className="flex items-center text-emerald-700 font-semibold py-1.5"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 mr-1" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
