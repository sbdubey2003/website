import React from 'react';

export interface BrandAssetSpec {
  id: string;
  label: string;
  src: string;
  width: number;
  height: number;
  /** Emblems/square marks look more balanced slightly taller than ultra-wide wordmarks */
  shape: 'emblem' | 'wordmark' | 'wide';
  keywords: string[];
}

export const BRAND_ASSET_CATALOG: BrandAssetSpec[] = [
  { id: 'dell', label: 'Dell Technologies', src: '/brands/dell.svg', width: 300, height: 300, shape: 'emblem', keywords: ['dell'] },
  { id: 'hp', label: 'HP Inc.', src: '/brands/hp.svg', width: 100, height: 100, shape: 'emblem', keywords: ['hp'] },
  { id: 'lenovo', label: 'Lenovo', src: '/brands/lenovo.svg', width: 500, height: 105, shape: 'wordmark', keywords: ['lenovo', 'thinkpad'] },
  { id: 'cpplus', label: 'CP PLUS', src: '/brands/cpplus.webp', width: 164, height: 26, shape: 'wide', keywords: ['cp plus', 'cpplus'] },
  { id: 'cisco', label: 'Cisco', src: '/brands/cisco.svg', width: 216, height: 114, shape: 'emblem', keywords: ['cisco'] },
  { id: 'hikvision', label: 'Hikvision', src: '/brands/hikvision.svg', width: 1024, height: 137, shape: 'wide', keywords: ['hikvision'] },
  { id: 'dlink', label: 'D-Link', src: '/brands/dlink.svg', width: 800, height: 161, shape: 'wordmark', keywords: ['d-link', 'dlink'] },
  { id: 'apc', label: 'APC by Schneider Electric', src: '/brands/apc.svg', width: 390, height: 165, shape: 'wordmark', keywords: ['apc'] },
  { id: 'schneider', label: 'Schneider Electric', src: '/brands/schneider.svg', width: 189, height: 57, shape: 'wordmark', keywords: ['schneider'] },
  { id: 'fortinet', label: 'Fortinet', src: '/brands/fortinet.svg', width: 1024, height: 124, shape: 'wide', keywords: ['fortinet'] },
  { id: 'intel', label: 'Intel', src: '/brands/intel.svg', width: 395, height: 156, shape: 'wordmark', keywords: ['intel'] },
  { id: 'microsoft', label: 'Microsoft', src: '/brands/microsoft.svg', width: 338, height: 72, shape: 'wordmark', keywords: ['microsoft'] },
  { id: 'apple', label: 'Apple', src: '/brands/apple.svg', width: 814, height: 1000, shape: 'emblem', keywords: ['apple'] },
  { id: 'asus', label: 'ASUS', src: '/brands/asus.svg', width: 240, height: 52, shape: 'wordmark', keywords: ['asus'] },
  { id: 'canon', label: 'Canon', src: '/brands/canon.svg', width: 1000, height: 209, shape: 'wordmark', keywords: ['canon'] },
  { id: 'epson', label: 'Epson', src: '/brands/epson.svg', width: 300, height: 74, shape: 'wordmark', keywords: ['epson'] },
  { id: 'brother', label: 'Brother', src: '/brands/brother.svg', width: 191, height: 46, shape: 'wordmark', keywords: ['brother'] },
  { id: 'sophos', label: 'Sophos', src: '/brands/sophos.svg', width: 204, height: 36, shape: 'wide', keywords: ['sophos'] },
  { id: 'dahua', label: 'Dahua Technology', src: '/brands/dahua.svg', width: 1024, height: 318, shape: 'wordmark', keywords: ['dahua'] },
  { id: 'ubiquiti', label: 'Ubiquiti UniFi', src: '/brands/ubiquiti.svg', width: 128, height: 129, shape: 'emblem', keywords: ['ubiquiti', 'unifi'] },
  { id: 'westerndigital', label: 'Western Digital', src: '/brands/westerndigital.svg', width: 999, height: 306, shape: 'wordmark', keywords: ['western digital', 'wd'] },
  { id: 'seagate', label: 'Seagate', src: '/brands/seagate.svg', width: 200, height: 49, shape: 'wordmark', keywords: ['seagate'] },
  { id: 'honeywell', label: 'Honeywell', src: '/brands/honeywell.svg', width: 678, height: 120, shape: 'wide', keywords: ['honeywell'] },
  { id: 'commscope', label: 'CommScope', src: '/brands/commscope.webp', width: 726, height: 96, shape: 'wide', keywords: ['commscope'] },
  { id: 'molex', label: 'Molex', src: '/brands/molex.svg', width: 546, height: 135, shape: 'wordmark', keywords: ['molex'] },
  { id: 'netrack', label: 'Netrack', src: '/brands/netrack.svg', width: 118, height: 25, shape: 'wordmark', keywords: ['netrack'] },
  { id: 'essl', label: 'eSSL Security', src: '/brands/essl.webp', width: 158, height: 92, shape: 'emblem', keywords: ['essl'] },
  { id: 'zkteco', label: 'ZKTeco', src: '/brands/zkteco.webp', width: 417, height: 96, shape: 'wordmark', keywords: ['zkteco'] },
];

const ASSET_BY_ID: Record<string, BrandAssetSpec> = Object.fromEntries(
  BRAND_ASSET_CATALOG.map((item) => [item.id, item])
);

export function resolveBrandAsset(brandName: string): BrandAssetSpec | null {
  const norm = (brandName || '').toLowerCase();
  if (!norm) return null;

  // Prefer APC emblem/wordmark when both APC & Schneider appear together
  if (norm.includes('schneider') && norm.includes('apc')) {
    return ASSET_BY_ID.apc;
  }

  for (const spec of BRAND_ASSET_CATALOG) {
    if (spec.keywords.some((kw) => norm.includes(kw))) {
      return spec;
    }
  }
  return null;
}

interface BrandImgProps {
  spec: BrandAssetSpec;
  className?: string;
  alt?: string;
}

export const BrandLogoImage: React.FC<BrandImgProps> = ({ spec, className = 'h-7 w-auto object-contain', alt }) => (
  <img
    src={spec.src}
    alt={alt || `${spec.label} Logo`}
    width={spec.width}
    height={spec.height}
    loading="lazy"
    decoding="async"
    draggable={false}
    className={`select-none ${className}`}
  />
);

const makeBrandComponent = (id: string, defaultClass = 'h-7 w-auto object-contain') => {
  const spec = ASSET_BY_ID[id];
  const Component: React.FC<{ className?: string; isWordmark?: boolean }> = ({ className }) => (
    <BrandLogoImage spec={spec} className={className || defaultClass} />
  );
  return Component;
};

// Named OEM logo exports preserved for compatibility across components
export const DellLogo = makeBrandComponent('dell', 'h-9 w-9 object-contain');
export const HPLogo = makeBrandComponent('hp', 'h-9 w-9 object-contain');
export const LenovoLogo = makeBrandComponent('lenovo', 'h-6 w-auto max-w-[110px] object-contain');
export const CPPlusLogo = makeBrandComponent('cpplus', 'h-6 w-auto max-w-[120px] object-contain');
export const CiscoLogo = makeBrandComponent('cisco', 'h-8 w-auto max-w-[90px] object-contain');
export const HikvisionLogo = makeBrandComponent('hikvision', 'h-5 w-auto max-w-[124px] object-contain');
export const DLinkLogo = makeBrandComponent('dlink', 'h-6 w-auto max-w-[110px] object-contain');
export const SchneiderAPCLogo = makeBrandComponent('schneider', 'h-7 w-auto max-w-[116px] object-contain');
export const APCLogo = makeBrandComponent('apc', 'h-7 w-auto max-w-[96px] object-contain');
export const FortinetLogo = makeBrandComponent('fortinet', 'h-5 w-auto max-w-[124px] object-contain');
export const IntelLogo = makeBrandComponent('intel', 'h-7 w-auto max-w-[84px] object-contain');
export const MicrosoftLogo = makeBrandComponent('microsoft', 'h-6 w-auto max-w-[116px] object-contain');
export const AppleLogo = makeBrandComponent('apple', 'h-7 w-auto object-contain');
export const AsusLogo = makeBrandComponent('asus', 'h-5 w-auto max-w-[100px] object-contain');
export const CanonLogo = makeBrandComponent('canon', 'h-6 w-auto max-w-[104px] object-contain');
export const EpsonLogo = makeBrandComponent('epson', 'h-6 w-auto max-w-[100px] object-contain');
export const BrotherLogo = makeBrandComponent('brother', 'h-6 w-auto max-w-[100px] object-contain');
export const SophosLogo = makeBrandComponent('sophos', 'h-5 w-auto max-w-[116px] object-contain');
export const DahuaLogo = makeBrandComponent('dahua', 'h-7 w-auto max-w-[112px] object-contain');
export const UbiquitiLogo = makeBrandComponent('ubiquiti', 'h-8 w-auto object-contain');
export const WesternDigitalLogo = makeBrandComponent('westerndigital', 'h-7 w-auto max-w-[114px] object-contain');
export const SeagateLogo = makeBrandComponent('seagate', 'h-6 w-auto max-w-[112px] object-contain');
export const HoneywellLogo = makeBrandComponent('honeywell', 'h-6 w-auto max-w-[118px] object-contain');
export const CommScopeLogo = makeBrandComponent('commscope', 'h-5 w-auto max-w-[126px] object-contain');
export const MolexLogo = makeBrandComponent('molex', 'h-6 w-auto max-w-[104px] object-contain');
export const NetrackLogo = makeBrandComponent('netrack', 'h-6 w-auto max-w-[118px] object-contain');
export const ESSLLogo = makeBrandComponent('essl', 'h-8 w-auto max-w-[100px] object-contain');
export const ZKTecoLogo = makeBrandComponent('zkteco', 'h-6 w-auto max-w-[112px] object-contain');

const sizeClassForContext = (shape: BrandAssetSpec['shape'], size: 'pill' | 'tile' | 'card') => {
  if (size === 'pill') {
    if (shape === 'emblem') return 'h-5 w-auto max-w-[36px] object-contain';
    if (shape === 'wide') return 'h-3.5 w-auto max-w-[82px] object-contain';
    return 'h-4 w-auto max-w-[76px] object-contain';
  }
  if (size === 'tile') {
    if (shape === 'emblem') return 'h-9 w-auto max-w-[64px] object-contain';
    if (shape === 'wide') return 'h-5 w-auto max-w-[128px] object-contain';
    return 'h-6 w-auto max-w-[118px] object-contain';
  }
  // card
  if (shape === 'emblem') return 'h-10 w-auto max-w-[72px] object-contain';
  if (shape === 'wide') return 'h-5 w-auto max-w-[134px] object-contain';
  return 'h-7 w-auto max-w-[122px] object-contain';
};

export const getBrandFullLogo = (
  brandName: string,
  className?: string,
  context: 'pill' | 'tile' | 'card' = 'tile'
) => {
  const spec = resolveBrandAsset(brandName);
  if (spec) {
    return (
      <BrandLogoImage
        spec={spec}
        alt={`${brandName} Logo`}
        className={className || sizeClassForContext(spec.shape, context)}
      />
    );
  }
  return (
    <span className="text-[11px] font-bold text-slate-700 tracking-tight whitespace-nowrap px-0.5">
      {brandName}
    </span>
  );
};

// Backward compatibility alias
export const getBrandIcon = (brandName: string, className?: string) => {
  return getBrandFullLogo(brandName, className, 'tile');
};

interface BrandPillProps {
  brand: string;
  className?: string;
  onClick?: () => void;
}

export const BrandPill: React.FC<BrandPillProps> = ({ brand, className = '', onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center px-3 py-1.5 h-8 rounded-lg bg-white border border-slate-200/90 shadow-2xs hover:border-blue-400 hover:shadow-md hover:scale-105 transition-all duration-200 select-none group cursor-pointer ${className}`}
      title={`Authorized Channel Partner: ${brand}`}
      aria-label={`Inquire about ${brand}`}
    >
      <div className="flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
        {getBrandFullLogo(brand, undefined, 'pill')}
      </div>
    </button>
  );
};
