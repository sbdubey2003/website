import { SITE_CONFIG } from '../data/siteConfig';
import { ServiceOffering } from '../data/servicesData';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

function getSocialSameAs(): string[] {
  return Object.values(SITE_CONFIG.socialProfiles).filter((val) => val.length > 0);
}

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.siteUrl}/#organization`,
    name: SITE_CONFIG.brandName,
    legalName: SITE_CONFIG.legalName,
    url: SITE_CONFIG.siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_CONFIG.siteUrl}/logo.jpeg`,
      width: 523,
      height: 255,
    },
    email: SITE_CONFIG.emails[0].display,
    telephone: SITE_CONFIG.phones[0].schemaValue,
    sameAs: getSocialSameAs(),
  };
}

export function buildLocalBusinessSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_CONFIG.siteUrl}/#localbusiness`,
    name: SITE_CONFIG.brandName,
    description:
      'Enterprise IT hardware sales, structured LAN & fiber networking, IP CCTV surveillance, on-demand IT support, and Annual Maintenance Contracts (AMC) in Faridabad, Delhi NCR, and Pan-India.',
    url: SITE_CONFIG.siteUrl,
    image: `${SITE_CONFIG.siteUrl}/logo.jpeg`,
    telephone: SITE_CONFIG.phones.map((p) => p.schemaValue),
    email: SITE_CONFIG.emails[0].display,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE_CONFIG.address.locality,
      addressRegion: SITE_CONFIG.address.region,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.countryCode,
    },
    areaServed: SITE_CONFIG.serviceAreas.map((area) => ({
      '@type': area === 'India' ? 'Country' : 'City',
      name: area,
    })),
    openingHours: SITE_CONFIG.openingHoursSchema,
    sameAs: getSocialSameAs(),
  };
}

export function buildWebSiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.siteUrl}/#website`,
    url: SITE_CONFIG.siteUrl,
    name: SITE_CONFIG.brandName,
    description: SITE_CONFIG.tagline,
    publisher: {
      '@id': `${SITE_CONFIG.siteUrl}/#organization`,
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildServiceSchema(service: ServiceOffering): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_CONFIG.siteUrl}${service.path}#service`,
    name: service.name,
    serviceType: service.shortTitle,
    description: service.summary,
    url: `${SITE_CONFIG.siteUrl}${service.path}`,
    provider: {
      '@id': `${SITE_CONFIG.siteUrl}/#localbusiness`,
    },
    areaServed: SITE_CONFIG.serviceAreas.map((area) => ({
      '@type': area === 'India' ? 'Country' : 'City',
      name: area,
    })),
  };
}
