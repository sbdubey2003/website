import { SITE_CONFIG } from '../data/siteConfig';
import { SERVICE_OFFERINGS, getServiceBySlug } from '../data/servicesData';
import {
  BreadcrumbItem,
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  buildServiceSchema,
  buildWebSiteSchema,
} from './schema';
import { normalizePathname } from '../router';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  canonical: string;
  robots: string;
  breadcrumbs?: BreadcrumbItem[];
  jsonLd: Record<string, unknown>[];
}

const STATIC_ROUTES: RouteMeta[] = [
  {
    path: '/',
    title: 'IT Services & AMC Company in Faridabad | N4T',
    description:
      'N4T offers IT hardware sales, structured networking, IP CCTV, 24x7 support & IT AMC in Faridabad & Delhi NCR. Request a free site audit today.',
    canonical: `${SITE_CONFIG.siteUrl}/`,
    robots: 'index, follow',
    jsonLd: [
      buildOrganizationSchema(),
      buildLocalBusinessSchema(),
      buildWebSiteSchema(),
    ],
  },
  {
    path: '/about',
    title: 'About N4T - Enterprise IT Partner in Faridabad | N4T',
    description:
      'Learn about Network 4 Technologies (N4T), our OEM channel partnerships, certified engineers, and 24x7 IT support across Faridabad, Delhi NCR & India.',
    canonical: `${SITE_CONFIG.siteUrl}/about`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_CONFIG.siteUrl}/` },
      { name: 'About N4T', url: `${SITE_CONFIG.siteUrl}/about` },
    ],
    jsonLd: [
      buildOrganizationSchema(),
      buildLocalBusinessSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', url: `${SITE_CONFIG.siteUrl}/` },
        { name: 'About N4T', url: `${SITE_CONFIG.siteUrl}/about` },
      ]),
    ],
  },
  {
    path: '/services',
    title: 'IT Services, Networking, CCTV & AMC in Faridabad | N4T',
    description:
      'Explore N4T IT solutions: bulk hardware procurement, CAT6/fiber networking, IP CCTV cameras, chip-level repair & AMC plans. Get a custom quote.',
    canonical: `${SITE_CONFIG.siteUrl}/services`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_CONFIG.siteUrl}/` },
      { name: 'Services', url: `${SITE_CONFIG.siteUrl}/services` },
    ],
    jsonLd: [
      buildOrganizationSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', url: `${SITE_CONFIG.siteUrl}/` },
        { name: 'Services', url: `${SITE_CONFIG.siteUrl}/services` },
      ]),
    ],
  },
  ...SERVICE_OFFERINGS.map((service): RouteMeta => {
    const breadcrumbs: BreadcrumbItem[] = [
      { name: 'Home', url: `${SITE_CONFIG.siteUrl}/` },
      { name: 'Services', url: `${SITE_CONFIG.siteUrl}/services` },
      { name: service.shortTitle, url: `${SITE_CONFIG.siteUrl}${service.path}` },
    ];
    return {
      path: service.path,
      title: service.metaTitle,
      description: service.metaDescription,
      canonical: `${SITE_CONFIG.siteUrl}${service.path}`,
      robots: 'index, follow',
      breadcrumbs,
      jsonLd: [
        buildOrganizationSchema(),
        buildLocalBusinessSchema(),
        buildServiceSchema(service),
        buildBreadcrumbSchema(breadcrumbs),
      ],
    };
  }),
  {
    path: '/contact',
    title: 'Contact N4T | IT Support & AMC Quotes in Faridabad',
    description:
      'Contact Network 4 Technologies in Faridabad for IT hardware, networking, CCTV, or AMC quotes. Call +91 7988678921 or message on WhatsApp 24x7.',
    canonical: `${SITE_CONFIG.siteUrl}/contact`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_CONFIG.siteUrl}/` },
      { name: 'Contact', url: `${SITE_CONFIG.siteUrl}/contact` },
    ],
    jsonLd: [
      buildOrganizationSchema(),
      buildLocalBusinessSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', url: `${SITE_CONFIG.siteUrl}/` },
        { name: 'Contact', url: `${SITE_CONFIG.siteUrl}/contact` },
      ]),
    ],
  },
  {
    path: '/blog',
    title: 'IT Infrastructure Guides & Insights Blog | N4T',
    description:
      'Practical IT AMC, business networking, Wi-Fi 6, IP CCTV surveillance, and hardware procurement guides for Faridabad & Delhi NCR businesses by N4T.',
    canonical: `${SITE_CONFIG.siteUrl}/blog`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_CONFIG.siteUrl}/` },
      { name: 'Blog', url: `${SITE_CONFIG.siteUrl}/blog` },
    ],
    jsonLd: [
      buildOrganizationSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', url: `${SITE_CONFIG.siteUrl}/` },
        { name: 'Blog', url: `${SITE_CONFIG.siteUrl}/blog` },
      ]),
    ],
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy & Data Handling | N4T',
    description:
      'Read how Network 4 Technologies (N4T) collects, uses, and protects inquiry details submitted via our website quote forms and support channels.',
    canonical: `${SITE_CONFIG.siteUrl}/privacy-policy`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_CONFIG.siteUrl}/` },
      { name: 'Privacy Policy', url: `${SITE_CONFIG.siteUrl}/privacy-policy` },
    ],
    jsonLd: [
      buildOrganizationSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', url: `${SITE_CONFIG.siteUrl}/` },
        { name: 'Privacy Policy', url: `${SITE_CONFIG.siteUrl}/privacy-policy` },
      ]),
    ],
  },
];

export const NOT_FOUND_META: RouteMeta = {
  path: '/404',
  title: 'Page Not Found (404) | N4T - Network 4 Technologies',
  description:
    'The page you requested could not be found. Browse N4T IT hardware, networking, CCTV surveillance, and enterprise AMC services.',
  canonical: `${SITE_CONFIG.siteUrl}/404`,
  robots: 'noindex, follow',
  jsonLd: [buildOrganizationSchema()],
};

export const PRERENDER_ROUTES: RouteMeta[] = [...STATIC_ROUTES, NOT_FOUND_META];

export function resolveRouteMeta(rawPath: string): RouteMeta {
  const path = normalizePathname(rawPath);
  const directMatch = STATIC_ROUTES.find((route) => route.path === path);
  if (directMatch) return directMatch;

  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '');
    const service = getServiceBySlug(slug);
    if (service) {
      const found = STATIC_ROUTES.find((route) => route.path === service.path);
      if (found) return found;
    }
  }

  return NOT_FOUND_META;
}
