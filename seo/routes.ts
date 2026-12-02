import { SITE_CONFIG } from '../data/siteConfig';
import { SERVICE_OFFERINGS, getServiceBySlug } from '../data/servicesData';
import { BLOG_POSTS, getBlogPostBySlug } from '../data/blogData';
import {
  BreadcrumbItem,
  buildBlogPostingSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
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
  ogType: 'website' | 'article';
  ogImage: string;
  changefreq?: 'weekly' | 'monthly';
  priority?: string;
  breadcrumbs?: BreadcrumbItem[];
  jsonLd: Record<string, unknown>[];
}

const DEFAULT_OG_IMAGE = `${SITE_CONFIG.siteUrl}/og-image.png`;

const STATIC_ROUTES: RouteMeta[] = [
  {
    path: '/',
    title: 'Enterprise IT Services & AMC in Faridabad NCR | N4T',
    description:
      'N4T offers IT hardware sales, structured networking, IP CCTV, 24x7 support & IT AMC in Faridabad & Delhi NCR. Request a free site audit today.',
    canonical: `${SITE_CONFIG.siteUrl}/`,
    robots: 'index, follow',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    changefreq: 'weekly',
    priority: '1.0',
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
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    changefreq: 'monthly',
    priority: '0.8',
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
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    changefreq: 'weekly',
    priority: '0.9',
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
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      changefreq: 'weekly',
      priority: '0.9',
      breadcrumbs,
      jsonLd: [
        buildOrganizationSchema(),
        buildLocalBusinessSchema(),
        buildServiceSchema(service),
        buildFaqSchema(service.faqs),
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
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    changefreq: 'monthly',
    priority: '0.8',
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
    title: 'IT Services, AMC & Networking Blog Faridabad | N4T',
    description:
      'Practical IT AMC, business networking, Wi-Fi 6, IP CCTV surveillance, and hardware procurement guides for Faridabad & Delhi NCR businesses by N4T.',
    canonical: `${SITE_CONFIG.siteUrl}/blog`,
    robots: 'index, follow',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    changefreq: 'weekly',
    priority: '0.8',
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
  ...BLOG_POSTS.map((post): RouteMeta => {
    const breadcrumbs: BreadcrumbItem[] = [
      { name: 'Home', url: `${SITE_CONFIG.siteUrl}/` },
      { name: 'Blog', url: `${SITE_CONFIG.siteUrl}/blog` },
      { name: post.title, url: `${SITE_CONFIG.siteUrl}${post.path}` },
    ];
    return {
      path: post.path,
      title: post.metaTitle,
      description: post.metaDescription,
      canonical: `${SITE_CONFIG.siteUrl}${post.path}`,
      robots: 'index, follow',
      ogType: 'article',
      ogImage: DEFAULT_OG_IMAGE,
      changefreq: 'monthly',
      priority: '0.7',
      breadcrumbs,
      jsonLd: [
        buildOrganizationSchema(),
        buildBlogPostingSchema(post),
        buildBreadcrumbSchema(breadcrumbs),
      ],
    };
  }),
  {
    path: '/privacy-policy',
    title: 'Privacy Policy & Client Data Protection Info | N4T',
    description:
      'Read how Network 4 Technologies (N4T) collects, uses, and protects inquiry details submitted via our website quote forms and support channels.',
    canonical: `${SITE_CONFIG.siteUrl}/privacy-policy`,
    robots: 'index, follow',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    changefreq: 'monthly',
    priority: '0.3',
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
  ogType: 'website',
  ogImage: DEFAULT_OG_IMAGE,
  jsonLd: [buildOrganizationSchema()],
};

export const INDEXABLE_ROUTES: RouteMeta[] = STATIC_ROUTES;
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

  if (path.startsWith('/blog/')) {
    const slug = path.replace('/blog/', '');
    const post = getBlogPostBySlug(slug);
    if (post) {
      const found = STATIC_ROUTES.find((route) => route.path === post.path);
      if (found) return found;
    }
  }

  return NOT_FOUND_META;
}
