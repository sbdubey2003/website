export interface ServiceOffering {
  slug: string;
  path: string;
  name: string;
  shortTitle: string;
  badge: string;
  contactOption: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  summary: string;
  overview: string[];
  deliverables: string[];
  brands: string[];
  relatedSlugs: string[];
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    slug: 'it-hardware-sales',
    path: '/services/it-hardware-sales',
    name: 'IT Hardware Sales & Commercial Procurement',
    shortTitle: 'IT Hardware Sales',
    badge: 'Genuine OEM',
    contactOption: 'Hardware Procurement (PCs/Laptops)',
    metaTitle: 'IT Hardware Sales in Faridabad & Delhi NCR | N4T',
    metaDescription:
      'Commercial desktops, laptops, workstations & office printers in Faridabad & Delhi NCR with GST billing and OEM warranty. Request a bulk quote from N4T.',
    h1: 'Enterprise IT Hardware Sales & Bulk Procurement in Faridabad & Delhi NCR',
    summary:
      '100% genuine commercial desktops, business laptops, CAD workstations, and high-speed office printers supplied directly through authorized OEM distribution channels.',
    overview: [
      'N4T supplies commercial-grade computing hardware tailored for corporate offices, schools, retail outlets, and growing SMEs across Faridabad, Gurugram, Noida, Delhi NCR, and Pan-India.',
      'Every laptop, workstation, desktop, and multifunction printer is sourced through authorized OEM channels with verifiable serial numbers, GST tax invoices, pre-configured OS setup, and manufacturer warranty support.',
    ],
    deliverables: [
      'Commercial Desktops & All-in-One PCs (Intel Core & AMD Ryzen configurations)',
      'Enterprise Laptops & Mobile Workstations with TPM 2.0 security',
      'Custom CAD, rendering, and engineering workstations',
      'Industrial & office multifunction laser/EcoTank printers',
      'Bulk procurement pricing with GST billing and on-site deployment',
    ],
    brands: ['Dell', 'HP', 'Lenovo', 'Asus', 'Apple', 'Canon', 'Epson', 'Brother'],
    relatedSlugs: ['enterprise-amc', 'networking-cabling', 'on-demand-it-support'],
  },
  {
    slug: 'networking-cabling',
    path: '/services/networking-cabling',
    name: 'Networking, Structured Cabling & Enterprise Wi-Fi',
    shortTitle: 'Networking & Cabling',
    badge: 'High Speed',
    contactOption: 'Networking & Structured Cabling',
    metaTitle: 'Networking & Cabling Solutions in Faridabad | N4T',
    metaDescription:
      'CAT6/CAT6A LAN cabling, optical fiber splicing, enterprise Wi-Fi 6, UTM firewalls & server racks in Faridabad & Delhi NCR. Book a site survey with N4T.',
    h1: 'Structured LAN Cabling, Enterprise Wi-Fi & Firewall Solutions in Faridabad',
    summary:
      'Turnkey structured CAT6/CAT6A cabling, optical fiber backbones, zero-dead-zone Wi-Fi 6 mesh, hardware UTM firewalls, and server rack installations.',
    overview: [
      'Reliable business operations depend on resilient wired and wireless connectivity. N4T engineers design and deploy end-to-end office, warehouse, and campus networks built for gigabit and 10G throughput.',
      'From neat patch-panel terminations and Fluke-tested structured cabling to Fortinet/Sophos UTM firewalls and 4U–42U server racks, our installations eliminate bottlenecks and packet loss.',
    ],
    deliverables: [
      'CAT6 & CAT6A structured LAN cabling, patch panels & neat rack dressing',
      'Optical fiber splicing, OTDR testing & multi-building backbone links',
      'Managed PoE switches and high-density Enterprise Wi-Fi 6 access points',
      'Next-gen UTM firewalls with VLAN segmentation and VPN security',
      '4U to 42U floor-standing server racks with redundant PDUs & APC UPS',
    ],
    brands: ['Cisco', 'D-Link', 'Fortinet', 'Sophos', 'Ubiquiti UniFi', 'Schneider APC', 'CommScope', 'Molex'],
    relatedSlugs: ['cctv-surveillance', 'enterprise-amc', 'it-hardware-sales'],
  },
  {
    slug: 'cctv-surveillance',
    path: '/services/cctv-surveillance',
    name: 'CCTV Surveillance & Biometric Access Control',
    shortTitle: 'CCTV Surveillance',
    badge: '24/7 Security',
    contactOption: 'CCTV & Surveillance Setup',
    metaTitle: 'CCTV Installation & Biometrics in Faridabad | N4T',
    metaDescription:
      '4K IP CCTV cameras, AI perimeter alerts, NVR storage & biometric attendance systems in Faridabad & Delhi NCR. Schedule an installation quote with N4T.',
    h1: 'IP CCTV Surveillance & Biometric Access Control in Faridabad & Delhi NCR',
    summary:
      'Full HD & 4K IP CCTV camera arrays, AI-driven intrusion monitoring, multi-terabyte NVR storage, and biometric attendance systems for workplaces and facilities.',
    overview: [
      'Protect offices, factories, retail stores, and schools with high-definition IP surveillance designed for crystal-clear visibility day and night.',
      'N4T integrates authorized Hikvision, CP Plus, Dahua, and biometric access systems with secure mobile viewing, RAID/NVR recording, and door-lock attendance synchronization.',
    ],
    deliverables: [
      '2MP, 4MP, 5MP & 4K IP dome, bullet, and Starlight color night-vision cameras',
      'Weatherproof IP67 outdoor installations with tidy concealed cabling',
      'Scalable 16- to 64-channel NVR recording with remote mobile/desktop playback',
      'AI human/vehicle detection and perimeter intrusion alert setups',
      'Fingerprint, RFID, and facial recognition biometric attendance & door locks',
    ],
    brands: ['Hikvision', 'CP Plus', 'Dahua', 'Honeywell', 'eSSL', 'ZKTeco'],
    relatedSlugs: ['networking-cabling', 'enterprise-amc', 'on-demand-it-support'],
  },
  {
    slug: 'on-demand-it-support',
    path: '/services/on-demand-it-support',
    name: 'On-Demand IT Support & Chip-Level Repair',
    shortTitle: 'On-Demand IT Support',
    badge: 'Fast SLA',
    contactOption: 'Emergency IT Support / Repair',
    metaTitle: 'On-Demand IT Support & Laptop Repair Faridabad | N4T',
    metaDescription:
      '24x7 helpdesk, rapid on-site IT troubleshooting, OS recovery & chip-level hardware repair in Faridabad & Delhi NCR. Call N4T for urgent support.',
    h1: 'On-Demand IT Support & Chip-Level Hardware Repair in Faridabad & NCR',
    summary:
      'Rapid remote and on-site engineering assistance for workstation breakdowns, network outages, virus removal, OS recovery, and component-level hardware repair.',
    overview: [
      'When critical computers, servers, or printers fail mid-workday, every minute of downtime impacts productivity. N4T provides responsive remote troubleshooting and rapid on-site dispatch across Faridabad and Delhi NCR.',
      'Beyond standard software diagnostics, our repair lab handles chip-level BGA diagnosis, SMPS/motherboard repairs, SSD/RAM upgrades, and thermal overhauls using genuine OEM spares.',
    ],
    deliverables: [
      '24x7 remote helpdesk and rapid on-site engineer dispatch in Delhi NCR',
      'Operating system recovery, software setup & printer/scanner troubleshooting',
      'Malware, ransomware defense & endpoint antivirus deployment',
      'Chip-level logic board, SMPS, display & thermal repair diagnostics',
      'Data backup checks and genuine OEM component replacements',
    ],
    brands: ['Microsoft', 'Dell', 'HP', 'Lenovo', 'Intel', 'Western Digital', 'Seagate'],
    relatedSlugs: ['enterprise-amc', 'it-hardware-sales', 'networking-cabling'],
  },
  {
    slug: 'enterprise-amc',
    path: '/services/enterprise-amc',
    name: 'Enterprise IT AMC (Annual Maintenance Contracts)',
    shortTitle: 'Enterprise AMC Support',
    badge: 'Proactive',
    contactOption: 'IT AMC Support',
    metaTitle: 'IT AMC Services Company in Faridabad & NCR | N4T',
    metaDescription:
      'Comprehensive & non-comprehensive IT AMC plans for desktops, laptops, servers & CCTV in Faridabad & Delhi NCR. Calculate your annual AMC quote with N4T.',
    h1: 'Enterprise IT Annual Maintenance Contracts (AMC) in Faridabad & Delhi NCR',
    summary:
      'Comprehensive and non-comprehensive IT AMC plans covering monthly preventive maintenance, unlimited emergency callouts, SLA-backed response, and OEM spare support.',
    overview: [
      'Eliminate unpredictable IT repair costs and prolonged downtime with N4T structured Annual Maintenance Contracts covering workstations, laptops, servers, network switches, and CCTV systems.',
      'Choose between Comprehensive (parts + labor) and Non-Comprehensive (preventive + labor) coverage models with scheduled monthly health audits and dedicated escalation SLAs.',
    ],
    deliverables: [
      'Comprehensive (with OEM parts) and Non-Comprehensive (labor) AMC options',
      'Monthly scheduled preventive maintenance, cleaning & health audits',
      'Unlimited emergency breakdown callouts with defined response SLAs',
      '24x7 remote helpdesk for software, OS, email & printer issues',
      'Standby hardware support and transparent annual per-asset pricing',
    ],
    brands: ['Dell', 'HP', 'Lenovo', 'Cisco', 'Hikvision', 'CP Plus', 'Microsoft'],
    relatedSlugs: ['on-demand-it-support', 'it-hardware-sales', 'networking-cabling'],
  },
];

export function getServiceBySlug(slug: string): ServiceOffering | undefined {
  return SERVICE_OFFERINGS.find((service) => service.slug === slug);
}
