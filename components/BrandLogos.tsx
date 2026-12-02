import React from 'react';

// --- Official SVG Vector Logos for Channel Partners (Pure Logo Graphics) ---

export const DellLogo: React.FC<{ className?: string; isWordmark?: boolean }> = ({ className = "h-5 w-auto", isWordmark = true }) => {
  if (isWordmark) {
    return (
      <svg viewBox="0 0 90 26" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="13" cy="13" r="11" stroke="#0076CE" strokeWidth="2.2" fill="#F0F7FF" />
        <text x="13" y="17" textAnchor="middle" fill="#0076CE" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="8" letterSpacing="0.5px">DELL</text>
        <text x="32" y="19" fill="#0076CE" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="17" letterSpacing="0.8px">DELL</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="50" cy="50" r="46" stroke="#0076CE" strokeWidth="7" fill="#F0F7FF" />
      <text x="50" y="58" textAnchor="middle" fill="#0076CE" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="26" letterSpacing="1px">DELL</text>
    </svg>
  );
};

export const HPLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="50" cy="50" r="48" fill="#0096D6" />
    <g transform="skewX(-16)">
      <text x="57" y="64" textAnchor="middle" fill="#FFFFFF" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="42">hp</text>
    </g>
  </svg>
);

export const LenovoLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 110 30" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="110" height="30" rx="4" fill="#E2231A" />
    <text x="55" y="21" textAnchor="middle" fill="#FFFFFF" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="18" letterSpacing="0.3px">
      Lenovo
    </text>
  </svg>
);

export const CPPlusLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 115 30" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="2" y="2" width="26" height="26" rx="5" fill="#E31E24" />
    <text x="15" y="20" textAnchor="middle" fill="#FFFFFF" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="13">CP</text>
    <text x="35" y="21" fill="#E31E24" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="17" letterSpacing="0.5px">PLUS</text>
  </svg>
);

export const CiscoLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 115 30" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <g fill="#049FD9">
      <rect x="3" y="13" width="3" height="12" rx="1.5" />
      <rect x="9" y="8" width="3" height="17" rx="1.5" />
      <rect x="15" y="12" width="3" height="13" rx="1.5" />
      <rect x="21" y="5" width="3" height="20" rx="1.5" />
      <rect x="27" y="1" width="3" height="24" rx="1.5" />
      <rect x="33" y="5" width="3" height="20" rx="1.5" />
      <rect x="39" y="12" width="3" height="13" rx="1.5" />
      <rect x="45" y="8" width="3" height="17" rx="1.5" />
      <rect x="51" y="13" width="3" height="12" rx="1.5" />
    </g>
    <text x="60" y="21" fill="#049FD9" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="19" letterSpacing="0.2px">
      cisco
    </text>
  </svg>
);

export const HikvisionLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 125 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="13" cy="14" r="9" stroke="#ED1C24" strokeWidth="2.5" />
    <circle cx="13" cy="14" r="4" fill="#ED1C24" />
    <text x="28" y="20" fill="#ED1C24" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="16" letterSpacing="0.4px">
      HIKVISION
    </text>
  </svg>
);

export const DLinkLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 105 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M7 14 C7 9, 12 5, 18 5 C24 5, 29 9, 29 14 C29 19, 24 23, 18 23 C12 23, 7 19, 7 14 Z" stroke="#00A499" strokeWidth="2.8" fill="none" />
    <path d="M17 14 C17 9, 22 5, 28 5 C34 5, 39 9, 39 14 C39 19, 34 23, 28 23 C22 23, 17 19, 17 14 Z" stroke="#7AC142" strokeWidth="2.8" fill="none" />
    <text x="44" y="20" fill="#0F172A" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="17">
      D-Link
    </text>
  </svg>
);

export const SchneiderAPCLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 120 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="2" y="3" width="34" height="22" rx="3.5" fill="#ED1C24" />
    <text x="19" y="18" textAnchor="middle" fill="#FFFFFF" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="12" letterSpacing="0.5px">APC</text>
    <text x="42" y="13" fill="#0F172A" fontFamily="'Outfit', Arial, sans-serif" fontWeight="800" fontSize="10">Schneider</text>
    <text x="42" y="22" fill="#3DCD58" fontFamily="'Outfit', Arial, sans-serif" fontWeight="800" fontSize="9">Electric</text>
  </svg>
);

export const FortinetLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 115 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="3" y="5" width="6" height="6" rx="1.2" fill="#EE3124" />
    <rect x="11" y="5" width="6" height="6" rx="1.2" fill="#EE3124" />
    <rect x="3" y="14" width="6" height="6" rx="1.2" fill="#EE3124" />
    <rect x="11" y="14" width="6" height="6" rx="1.2" fill="#EE3124" />
    <text x="23" y="20" fill="#EE3124" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="16" letterSpacing="0.4px">
      FORTINET
    </text>
  </svg>
);

export const IntelLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 85 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="10" y="4" width="4" height="4" rx="1" fill="#00C7FD" />
    <text x="8" y="21" fill="#0068B5" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="21" letterSpacing="-0.5px">
      intel
    </text>
  </svg>
);

export const MicrosoftLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 115 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="3" y="5" width="7.5" height="7.5" fill="#F25022" />
    <rect x="12" y="5" width="7.5" height="7.5" fill="#7FBA00" />
    <rect x="3" y="14" width="7.5" height="7.5" fill="#00A4EF" />
    <rect x="12" y="14" width="7.5" height="7.5" fill="#FFB900" />
    <text x="25" y="20" fill="#475569" fontFamily="'Plus Jakarta Sans', Arial, sans-serif" fontWeight="700" fontSize="15">
      Microsoft
    </text>
  </svg>
);

export const AppleLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path 
      d="M14 6 C15.2 4.5 16 2.5 15.8 0.5 C14 0.6 11.8 1.8 10.6 3.2 C9.5 4.5 8.6 6.6 8.8 8.6 C10.8 8.7 12.8 7.5 14 6 Z M20.2 17.5 C20.2 13.5 23.3 11.4 23.5 11.3 C21.5 8.4 18.5 8 17.4 7.9 C14.9 7.7 12.4 9.4 11.1 9.4 C9.8 9.4 7.8 7.9 5.8 7.9 C3.2 7.9 0.8 9.5 -0.6 12 C-3.3 16.7 -1.3 23.7 1.3 27.5 C2.6 29.4 4 31.5 6.1 31.4 C8.1 31.3 8.9 30.1 11.3 30.1 C13.6 30.1 14.4 31.4 16.4 31.4 C18.5 31.3 19.8 29.4 21.1 27.5 C22.6 25.4 23.2 23.3 23.5 22.2 C23.2 22.1 20.2 20.9 20.2 17.5 Z" 
      transform="scale(0.8) translate(3, 1)" 
      fill="#1E293B" 
    />
  </svg>
);

export const AsusLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 95 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <text x="5" y="21" fill="#00539B" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="21" letterSpacing="1.8px">
      ASUS
    </text>
    <line x1="5" y1="14" x2="88" y2="14" stroke="#FFFFFF" strokeWidth="1.8" />
  </svg>
);

export const CanonLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 95 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <text x="4" y="21" fill="#CC0000" fontFamily="'Outfit', Georgia, serif" fontWeight="900" fontSize="22" letterSpacing="0.5px">
      Canon
    </text>
  </svg>
);

export const EpsonLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 90 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <text x="4" y="21" fill="#003399" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="22" letterSpacing="1px">
      EPSON
    </text>
  </svg>
);

export const BrotherLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 95 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <text x="4" y="20" fill="#1B365D" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="21">
      brother
    </text>
  </svg>
);

export const SophosLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 105 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M5 7 L12 3 L19 7 L19 15 C19 20 12 24 12 24 C12 24 5 20 5 15 Z" fill="#0078D2" />
    <text x="24" y="20" fill="#0078D2" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="16" letterSpacing="0.5px">
      SOPHOS
    </text>
  </svg>
);

export const DahuaLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 100 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="12" cy="14" r="8" stroke="#E50012" strokeWidth="2.2" />
    <path d="M7 14 A4.5 4.5 0 0 1 17 14" stroke="#0076CE" strokeWidth="1.8" />
    <text x="25" y="20" fill="#E50012" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="17">
      dahua
    </text>
  </svg>
);

export const UbiquitiLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 95 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="3" y="4" width="20" height="20" rx="4" fill="#002B49" />
    <path d="M8 9 L17 9 L17 18 L13 18 L13 14 L15 14" stroke="#006FFF" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    <text x="28" y="20" fill="#002B49" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="17" letterSpacing="0.5px">
      UniFi
    </text>
  </svg>
);

export const WesternDigitalLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 75 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="2" y="3" width="28" height="22" rx="4" fill="#005494" />
    <text x="16" y="19" textAnchor="middle" fill="#FFFFFF" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="14">WD</text>
    <text x="36" y="20" fill="#005494" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="16">WD</text>
  </svg>
);

export const SeagateLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 105 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="12" cy="14" r="9" fill="#F0FDF4" stroke="#009639" strokeWidth="2.2" />
    <text x="27" y="20" fill="#009639" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="15" letterSpacing="0.5px">
      SEAGATE
    </text>
  </svg>
);

export const HoneywellLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 110 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <text x="4" y="20" fill="#EE3124" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="17" letterSpacing="0.2px">
      Honeywell
    </text>
  </svg>
);

export const CommScopeLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 115 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <text x="4" y="20" fill="#004B87" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="15" letterSpacing="0.4px">
      COMMSCOPE
    </text>
  </svg>
);

export const MolexLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 85 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <text x="4" y="20" fill="#E31B23" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="18" letterSpacing="0.5px">
      molex
    </text>
  </svg>
);

export const NetrackLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 95 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <text x="4" y="20" fill="#0284C7" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="16">
      NETRACK
    </text>
  </svg>
);

export const ValrackLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 90 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <text x="4" y="20" fill="#334155" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="16">
      VALRACK
    </text>
  </svg>
);

export const ESSLLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 75 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <text x="4" y="20" fill="#1E3A8A" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="19">
      eSSL
    </text>
  </svg>
);

export const ZKTecoLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 90 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <text x="4" y="20" fill="#65A30D" fontFamily="'Outfit', Arial, sans-serif" fontWeight="900" fontSize="18">
      ZKTeco
    </text>
  </svg>
);

export const GenericOEMLogo: React.FC<{ className?: string; label?: string }> = ({ className = "h-5 w-auto", label = "OEM" }) => (
  <svg viewBox="0 0 80 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="80" height="28" rx="5" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="2" />
    <text x="40" y="19" textAnchor="middle" fill="#475569" fontFamily="'Outfit', Arial, sans-serif" fontWeight="800" fontSize="13">
      {label.slice(0, 7).toUpperCase()}
    </text>
  </svg>
);

// --- Brand Logo Resolver (Returns Pure Graphic Logo, NO Name Text) ---

export const getBrandFullLogo = (brandName: string, className: string = "h-5 w-auto max-h-5 object-contain") => {
  const norm = (brandName || '').toLowerCase();

  if (norm.includes('dell')) return <DellLogo className={className} isWordmark={true} />;
  if (norm.includes('hp')) return <HPLogo className={className} />;
  if (norm.includes('lenovo') || norm.includes('thinkpad')) return <LenovoLogo className={className} />;
  if (norm.includes('cp plus') || norm.includes('cpplus')) return <CPPlusLogo className={className} />;
  if (norm.includes('cisco')) return <CiscoLogo className={className} />;
  if (norm.includes('hikvision')) return <HikvisionLogo className={className} />;
  if (norm.includes('d-link') || norm.includes('dlink')) return <DLinkLogo className={className} />;
  if (norm.includes('schneider') || norm.includes('apc')) return <SchneiderAPCLogo className={className} />;
  if (norm.includes('fortinet')) return <FortinetLogo className={className} />;
  if (norm.includes('intel')) return <IntelLogo className={className} />;
  if (norm.includes('microsoft')) return <MicrosoftLogo className={className} />;
  if (norm.includes('apple')) return <AppleLogo className={className} />;
  if (norm.includes('asus')) return <AsusLogo className={className} />;
  if (norm.includes('canon')) return <CanonLogo className={className} />;
  if (norm.includes('epson')) return <EpsonLogo className={className} />;
  if (norm.includes('brother')) return <BrotherLogo className={className} />;
  if (norm.includes('sophos')) return <SophosLogo className={className} />;
  if (norm.includes('dahua')) return <DahuaLogo className={className} />;
  if (norm.includes('ubiquiti') || norm.includes('unifi')) return <UbiquitiLogo className={className} />;
  if (norm.includes('western digital') || norm.includes('wd')) return <WesternDigitalLogo className={className} />;
  if (norm.includes('seagate')) return <SeagateLogo className={className} />;
  if (norm.includes('honeywell')) return <HoneywellLogo className={className} />;
  if (norm.includes('commscope')) return <CommScopeLogo className={className} />;
  if (norm.includes('molex')) return <MolexLogo className={className} />;
  if (norm.includes('netrack')) return <NetrackLogo className={className} />;
  if (norm.includes('valrack')) return <ValrackLogo className={className} />;
  if (norm.includes('essl')) return <ESSLLogo className={className} />;
  if (norm.includes('zkteco')) return <ZKTecoLogo className={className} />;
  
  return <GenericOEMLogo className={className} label={brandName} />;
};

// Backward compatibility alias
export const getBrandIcon = (brandName: string, className: string = "h-5 w-auto") => {
  return getBrandFullLogo(brandName, className);
};

// --- BrandPill (Pure Logo Badge, NO Text Name) ---

interface BrandPillProps {
  brand: string;
  className?: string;
  onClick?: () => void;
}

export const BrandPill: React.FC<BrandPillProps> = ({ brand, className = "", onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center px-3 py-1.5 h-8 rounded-lg bg-white border border-slate-200/90 shadow-2xs hover:border-blue-400 hover:shadow-md hover:scale-105 transition-all duration-200 select-none group cursor-pointer ${className}`}
      title={`Authorized Channel Partner: ${brand}`}
      aria-label={`Inquire about ${brand}`}
    >
      <div className="flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
        {getBrandFullLogo(brand, "h-4.5 w-auto max-h-[19px] object-contain")}
      </div>
    </button>
  );
};
