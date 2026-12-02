export interface BlogPost {
  slug: string;
  path: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  publishedDate: string;
  readTime: string;
  excerpt: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
  relatedServiceSlug: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'it-amc-cost-guide-faridabad',
    path: '/blog/it-amc-cost-guide-faridabad',
    title: 'How Much Does an IT AMC Cost for a 15–50 PC Office in Faridabad?',
    metaTitle: 'IT AMC Pricing Guide for Offices in Faridabad | N4T',
    metaDescription:
      'Compare comprehensive vs non-comprehensive IT AMC pricing per PC, server & CCTV camera in Faridabad & Delhi NCR. Plan your annual IT budget with N4T.',
    category: 'IT AMC & Support',
    publishedDate: '2026-12-01',
    readTime: '5 min read',
    excerpt:
      'A practical breakdown of per-PC, server, and CCTV annual maintenance rates in Faridabad—and when comprehensive coverage beats pay-per-visit repairs.',
    relatedServiceSlug: 'enterprise-amc',
    sections: [
      {
        heading: '1. Comprehensive vs. Non-Comprehensive AMC Explained',
        paragraphs: [
          'Businesses across Faridabad, IMT Faridabad, and Delhi NCR typically choose between two Annual Maintenance Contract structures depending on hardware age and internal IT maturity.',
          'A Non-Comprehensive AMC covers scheduled monthly preventive health checks, OS and printer troubleshooting, antivirus verification, and unlimited breakdown labor visits—while faulty hardware components such as SSDs, RAM, or SMPS units are billed separately on approval. A Comprehensive AMC bundles both engineer labor and covered replacement spares into one fixed annual fee.',
        ],
        bullets: [
          'Non-Comprehensive benchmark: ₹1,600/PC/yr, ₹750/CCTV/yr, ₹4,500/Server/yr (indicative starting rates)',
          'Comprehensive benchmark: ₹3,200/PC/yr, ₹1,200/CCTV/yr, ₹8,500/Server/yr (indicative starting rates)',
          'Consumables such as printer toner, drum units, and physical/surge damage remain excluded and quoted transparently',
        ],
      },
      {
        heading: '2. What Factors Influence Your Final AMC Quote?',
        paragraphs: [
          'Before issuing a commercial quotation, N4T engineers conduct a brief hardware audit covering device age, existing thermal health, network complexity, and required emergency SLA response windows.',
          'Fleets standardized on commercial Lenovo ThinkPad/ThinkCentre, Dell OptiPlex/Latitude, or HP ProDesk hardware consistently cost less to maintain over three to five years than mixed unbranded assemblies.',
        ],
      },
      {
        heading: '3. Why Preventive Monthly Visits Save More Than Emergency Fixes',
        paragraphs: [
          'Most costly workplace outages—failing SSDs, overheating server fans, choked UPS batteries, or silent CCTV NVR disk errors—give warning signs weeks before total failure. Scheduled monthly checks catch them during normal maintenance windows instead of mid-workday emergencies.',
        ],
      },
    ],
  },
  {
    slug: 'cat6-vs-optical-fiber-office-networking-faridabad',
    path: '/blog/cat6-vs-optical-fiber-office-networking-faridabad',
    title: 'CAT6 vs. CAT6A vs. Optical Fiber: Designing Reliable Office & Factory Networks',
    metaTitle: 'CAT6 vs Optical Fiber Office Networking Guide | N4T',
    metaDescription:
      'Learn when to use CAT6, CAT6A, or optical fiber cabling for offices, schools & factories in Faridabad & NCR. Get structured networking advice from N4T.',
    category: 'Networking & Wi-Fi',
    publishedDate: '2026-11-24',
    readTime: '4 min read',
    excerpt:
      'Choosing the right structured cabling backbone prevents packet drops, slow ERP screens, and expensive re-cabling when your team grows.',
    relatedServiceSlug: 'networking-cabling',
    sections: [
      {
        heading: '1. Where Standard CAT6 Copper Still Excels',
        paragraphs: [
          'For desk workstation drops, IP phones, printers, and standard PoE CCTV cameras within 90 meters of the nearest floor switch rack, certified pure-copper CAT6 reliably delivers 1 Gbps speeds with zero practical bottlenecks.',
        ],
      },
      {
        heading: '2. When to Step Up to CAT6A or Optical Fiber',
        paragraphs: [
          'If your office spans multiple floors, links separate factory sheds in IMT Faridabad, or feeds high-density Wi-Fi 6 access points and NAS storage servers, 10G uplinks become critical.',
        ],
        bullets: [
          'Use CAT6A for short high-noise runs, server-to-switch 10G links, and high-throughput Wi-Fi 6 ceiling drops',
          'Use Single-Mode or Multi-Mode Optical Fiber whenever cable distance exceeds 90 meters or runs outdoors between buildings',
          'Always terminate inside labeled 4U–42U patch panels with APC/Schneider UPS backup for core PoE switches',
        ],
      },
    ],
  },
  {
    slug: 'ip-cctv-nvr-storage-guide-faridabad-businesses',
    path: '/blog/ip-cctv-nvr-storage-guide-faridabad-businesses',
    title: 'IP CCTV Camera & NVR Storage Checklist for Offices, Retailers & Warehouses',
    metaTitle: 'IP CCTV Camera & NVR Storage Checklist in NCR | N4T',
    metaDescription:
      'Plan IP CCTV camera placement, night vision, PoE switches & 30-to-90 day NVR storage for Faridabad offices & warehouses. Get a site audit from N4T.',
    category: 'CCTV & Security',
    publishedDate: '2026-11-15',
    readTime: '5 min read',
    excerpt:
      'Avoid blurry night footage and missing NVR recordings by sizing resolution, lighting, PoE power, and surveillance hard drives correctly from day one.',
    relatedServiceSlug: 'cctv-surveillance',
    sections: [
      {
        heading: '1. Selecting the Right Camera Per Zone',
        paragraphs: [
          'Using one generic camera model everywhere leaves blind spots or washes out license plates and packing labels. Indoor corridors and billing desks benefit from wide-angle 2MP/4MP domes, while warehouse loading bays and outdoor gates need IP67 weatherproof bullets with Starlight color night vision.',
        ],
      },
      {
        heading: '2. Why Surveillance-Grade HDDs and UPS Backup Matter',
        paragraphs: [
          'Standard desktop hard drives fail rapidly under 24/7 multi-stream NVR writes. Pair Hikvision or CP Plus NVRs exclusively with dedicated surveillance drives (WD Purple / Seagate SkyHawk) and back up both the NVR and PoE switch on a dedicated UPS.',
        ],
        bullets: [
          'Calculate retention properly: 16× 4MP H.265+ cameras typically need 6–8 TB for 30 days of 24/7 recording',
          'Keep security cameras on an isolated VLAN behind your UTM firewall for safer remote mobile access',
        ],
      },
    ],
  },
];

export const PROPOSED_BLOG_TOPICS: Array<{
  title: string;
  targetService: string;
  status: 'Published' | 'Planned';
  slug?: string;
}> = [
  {
    title: 'How Much Does an IT AMC Cost for a 15–50 PC Office in Faridabad?',
    targetService: 'Enterprise AMC Support',
    status: 'Published',
    slug: 'it-amc-cost-guide-faridabad',
  },
  {
    title: 'CAT6 vs. CAT6A vs. Optical Fiber: Designing Reliable Office & Factory Networks in Faridabad',
    targetService: 'Networking & Cabling',
    status: 'Published',
    slug: 'cat6-vs-optical-fiber-office-networking-faridabad',
  },
  {
    title: 'IP CCTV Camera & NVR Storage Checklist for Offices, Retailers & Warehouses in Delhi NCR',
    targetService: 'CCTV Surveillance',
    status: 'Published',
    slug: 'ip-cctv-nvr-storage-guide-faridabad-businesses',
  },
  {
    title: 'Comprehensive vs. Non-Comprehensive IT AMC: Which Contract Saves SMEs More in Faridabad?',
    targetService: 'Enterprise AMC Support',
    status: 'Planned',
  },
  {
    title: 'Zero Dead-Zone Office Wi-Fi 6 Planning Guide for Multi-Floor Workspaces in Delhi NCR',
    targetService: 'Networking & Cabling',
    status: 'Planned',
  },
  {
    title: 'Commercial Desktops vs. Business Laptops: Bulk Procurement Checklist for Faridabad SMEs',
    targetService: 'IT Hardware Sales',
    status: 'Planned',
  },
  {
    title: 'How Hardware UTM Firewalls (Fortinet & Sophos) Protect Small Offices from Ransomware',
    targetService: 'Networking & Cabling',
    status: 'Planned',
  },
  {
    title: 'Biometric Attendance & Door Access Control Setup Guide for Factories in IMT Faridabad',
    targetService: 'CCTV Surveillance',
    status: 'Planned',
  },
  {
    title: 'SSD & RAM Upgrade vs. New PC Purchase: Extending School & Office Fleet Lifespan',
    targetService: 'On-Demand IT Support',
    status: 'Planned',
  },
  {
    title: 'Pre-Move Office IT Infrastructure Checklist: Cabling, Racks, ISP Failover & CCTV',
    targetService: 'Networking & Cabling',
    status: 'Planned',
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
