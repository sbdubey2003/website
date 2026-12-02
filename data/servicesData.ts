export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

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
  benefits: string[];
  process: ProcessStep[];
  deliverables: string[];
  customerSegments: string[];
  brands: string[];
  faqs: ServiceFAQ[];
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
    metaTitle: 'IT Hardware Sales & Laptops in Faridabad NCR | N4T',
    metaDescription:
      'Buy commercial desktops, business laptops, CAD workstations & office printers in Faridabad with GST billing & OEM warranty. Request a quote from N4T.',
    h1: 'IT Hardware Sales & Bulk Commercial Procurement in Faridabad',
    summary:
      '100% genuine commercial desktops, business laptops, engineering CAD workstations, and high-volume office printers supplied directly through authorized OEM distribution channels.',
    overview: [
      'Growing offices, manufacturing plants, schools, retailers, and e-commerce operations across Faridabad, Ballabgarh, IMT Faridabad, Gurugram, Noida, and Delhi NCR rely on dependable computing hardware that does not stall under daily workloads. Network 4 Technologies (N4T) simplifies commercial IT procurement by supplying business-class desktops, laptops, servers, UPS systems, and laser multifunction printers through direct authorized OEM channels.',
      'Unlike consumer retail units that lack enterprise manageability or on-site service tiers, every system delivered by N4T carries verifiable OEM serial numbers, official GST tax invoices for input credit, and manufacturer-backed on-site warranty coverage. Before dispatch, our engineering team handles SSD and RAM validation, Windows or Linux OS imaging, Microsoft Office licensing alignment, and standard security hardening so devices arrive ready for your team.',
      'Whether you are outfitting a 10-seat office in Sector 15 Faridabad, scaling an engineering CAD workstation floor in Gurugram, setting up a smart classroom lab, or procuring barcode and invoice printers for a high-volume e-commerce fulfillment hub, N4T pairs wholesale channel pricing with local engineering support and seamless transition into long-term maintenance.',
    ],
    benefits: [
      '100% genuine OEM-sourced hardware with verifiable serial numbers and zero grey-market components',
      'Official GST tax invoices and structured commercial bulk pricing for SMEs and institutions',
      'Pre-deployment OS imaging, driver updates, and standard productivity setup prior to delivery',
      'Single-vendor accountability spanning procurement, network integration, and post-warranty repair',
    ],
    process: [
      {
        step: '01',
        title: 'Workload & Spec Assessment',
        description:
          'We evaluate your daily software stack (accounting, ERP, CAD, browser workloads, POS billing) to recommend right-sized CPU, NVMe SSD, RAM, and display specifications.',
      },
      {
        step: '02',
        title: 'OEM Channel Quotation',
        description:
          'Receive an itemized commercial quote comparing suitable Lenovo, Dell, HP, Asus, or Apple models alongside warranty terms and GST pricing.',
      },
      {
        step: '03',
        title: 'Pre-Configuration & QA',
        description:
          'Before delivery, N4T engineers inspect every unit, configure OS profiles, join domains or cloud workspaces, and validate network and printer connectivity.',
      },
      {
        step: '04',
        title: 'On-Site Delivery & Lifecycle Care',
        description:
          'Systems are installed cleanly at your Faridabad or Delhi NCR site with optional coverage under our enterprise IT AMC plans.',
      },
    ],
    deliverables: [
      'Commercial Desktops & All-in-One PCs (Intel Core & AMD Ryzen configurations)',
      'Enterprise Laptops & Mobile Workstations with hardware TPM 2.0 security',
      'Custom CAD, rendering, and engineering workstations with dedicated GPUs',
      'Industrial & office multifunction laser, EcoTank, and barcode printers',
      'APC / Schneider UPS power backup units and genuine OEM replacement spares',
    ],
    customerSegments: [
      'Corporate offices & SMEs across Faridabad and Delhi NCR',
      'Manufacturing units in IMT Faridabad & industrial estates',
      'Schools, coaching institutes & computer laboratories',
      'Retail showrooms, POS counters & e-commerce fulfillment sellers',
    ],
    brands: ['Dell', 'HP', 'Lenovo', 'Asus', 'Apple', 'Canon', 'Epson', 'Brother'],
    faqs: [
      {
        question: 'Do you provide official GST invoices for corporate hardware purchases?',
        answer:
          'Yes. Every commercial laptop, desktop, workstation, server, and printer supplied by N4T includes an official GST tax invoice so your business can claim input tax credit cleanly.',
      },
      {
        question: 'Are the laptops and desktops covered under manufacturer warranty?',
        answer:
          'Yes. All systems are procured through authorized OEM distribution partners with verifiable serial numbers and official manufacturer on-site or carry-in warranties.',
      },
      {
        question: 'Can N4T supply bulk quantities with pre-installed business software?',
        answer:
          'Yes. For bulk orders we coordinate OS setup, standard productivity tools, printer mapping, and endpoint antivirus readiness before handing systems over to your staff.',
      },
      {
        question: 'Do you supply hardware outside Faridabad?',
        answer:
          'While our headquarters and rapid field engineers cover Faridabad, Gurugram, Noida, and Delhi NCR, we fulfill bulk commercial hardware deployments Pan-India.',
      },
      {
        question: 'Can new hardware be enrolled into an N4T Annual Maintenance Contract?',
        answer:
          'Yes. Once OEM warranties expire—or immediately for preventive health checks, OS support, and printer care—we cover your entire fleet under our Enterprise IT AMC plans.',
      },
    ],
    relatedSlugs: ['enterprise-amc', 'networking-cabling', 'on-demand-it-support'],
  },
  {
    slug: 'networking-cabling',
    path: '/services/networking-cabling',
    name: 'Networking, Structured Cabling & Enterprise Wi-Fi',
    shortTitle: 'Networking & Cabling',
    badge: 'High Speed',
    contactOption: 'Networking & Structured Cabling',
    metaTitle: 'Office Networking & Cabling in Faridabad NCR | N4T',
    metaDescription:
      'CAT6/CAT6A LAN cabling, optical fiber splicing, enterprise Wi-Fi 6, UTM firewalls & server racks in Faridabad & NCR. Book a site survey with N4T.',
    h1: 'Networking Solutions, Structured Cabling & Wi-Fi 6 in Faridabad',
    summary:
      'Turnkey structured CAT6/CAT6A LAN cabling, optical fiber backbones, zero-dead-zone enterprise Wi-Fi 6 mesh, hardware UTM firewalls, and server rack setup.',
    overview: [
      'Unstable Wi-Fi, tangled patch cables, frequent switch lockups, and slow local file transfers cost teams hours of productivity every week. Network 4 Technologies (N4T) designs and deploys structured LAN, WAN, optical fiber, and wireless networks built for continuous business uptime across Faridabad, Gurugram, Noida, and Delhi NCR.',
      'Our field engineers handle complete turnkey execution: floor layout mapping, concealed conduit and PVC/GI tray routing, CAT6 and CAT6A copper termination, multi-building optical fiber splicing with OTDR verification, keystone jack labeling, and tidy patch-panel dressing inside 4U to 42U floor-standing server racks.',
      'To protect internal business data, we pair high-throughput Cisco, D-Link, and Ubiquiti UniFi switching and Wi-Fi 6 access points with hardware UTM firewalls from Fortinet and Sophos—enforcing guest VLAN isolation, dual-ISP failover, secure site-to-site VPNs, and bandwidth prioritization for cloud ERP, VoIP, and CCTV streams.',
    ],
    benefits: [
      'Clean, labeled, and documented patch panels that simplify future troubleshooting and office expansion',
      'Zero dead-zone wireless coverage calibrated for multi-floor offices, schools, and warehouses',
      'Hardware UTM firewall policies separating guest devices, POS/CCTV VLANs, and core corporate systems',
      'Redundant dual-WAN failover and APC/Schneider UPS integration to keep internet links live during outages',
    ],
    process: [
      {
        step: '01',
        title: 'On-Site Floor & RF Survey',
        description:
          'Our engineers inspect wall partitions, ceiling heights, rack space, and user density to map cable runs, switch ports, and Wi-Fi access point placement.',
      },
      {
        step: '02',
        title: 'Bill of Materials & Topology Plan',
        description:
          'We share a transparent design covering CAT6/fiber lengths, PoE switch capacity, firewall throughput, rack size, and UPS backup.',
      },
      {
        step: '03',
        title: 'Turnkey Cabling & Rack Dressing',
        description:
          'Certified technicians pull, terminate, crimp, and label every node, install server racks and PDUs, and configure VLANs and Wi-Fi SSIDs.',
      },
      {
        step: '04',
        title: 'Certification Testing & Handover',
        description:
          'Every port is tested for link speed and stability, followed by port-map documentation and optional ongoing AMC monitoring.',
      },
    ],
    deliverables: [
      'CAT6 & CAT6A structured LAN cabling, I/O faceplates, and patch panel termination',
      'Optical fiber backbone laying, splicing, and inter-floor/inter-building links',
      'Managed Gigabit / 10G PoE switches and Enterprise Wi-Fi 6 access point mesh',
      'Fortinet & Sophos hardware UTM firewalls with VPN, content filtering, and dual-WAN failover',
      '4U to 42U Netrack / Valrack server cabinets with PDUs and APC Smart-UPS backup',
    ],
    customerSegments: [
      'Multi-floor corporate offices & co-working spaces in Faridabad & NCR',
      'Manufacturing plants & warehouses requiring fiber backbones',
      'Schools & institutes needing campus-wide managed Wi-Fi',
      'Retail chains & e-commerce hubs running cloud ERP & barcode scanners',
    ],
    brands: ['Cisco', 'D-Link', 'Fortinet', 'Sophos', 'Ubiquiti UniFi', 'Schneider APC', 'CommScope', 'Molex'],
    faqs: [
      {
        question: 'Does N4T handle new office IT cabling from scratch before furniture installation?',
        answer:
          'Yes. Coordinating with your interior contractor early allows us to route concealed conduits for LAN points, Wi-Fi ceiling drops, biometric doors, and CCTV cleanly before workstations arrive.',
      },
      {
        question: 'Should our office choose CAT6, CAT6A, or optical fiber cabling?',
        answer:
          'Standard office desk drops up to 90 meters work well on certified CAT6, 10G server uplinks benefit from CAT6A, and long factory floor or multi-building runs over 90 meters require optical fiber.',
      },
      {
        question: 'Can you fix messy existing server racks without disrupting daytime work?',
        answer:
          'Yes. We regularly perform weekend or after-hours rack re-dressing, cable labeling, switch upgrades, and firewall cutovers in Faridabad and Delhi NCR to minimize downtime.',
      },
      {
        question: 'Do you configure dual-ISP internet failover and guest Wi-Fi isolation?',
        answer:
          'Yes. Using Fortinet, Sophos, or UniFi gateways we configure automatic primary/backup ISP failover and isolate guest phones onto separate bandwidth-limited VLANs.',
      },
      {
        question: 'Are networking switches and firewalls covered under AMC?',
        answer:
          'Yes. Switches, routers, access points, racks, and structured links can be monitored and maintained under N4T Enterprise AMC contracts.',
      },
    ],
    relatedSlugs: ['cctv-surveillance', 'enterprise-amc', 'it-hardware-sales'],
  },
  {
    slug: 'cctv-surveillance',
    path: '/services/cctv-surveillance',
    name: 'CCTV Surveillance & Biometric Access Control',
    shortTitle: 'CCTV Surveillance',
    badge: '24/7 Security',
    contactOption: 'CCTV & Surveillance Setup',
    metaTitle: 'IP CCTV Installation & Security in Faridabad | N4T',
    metaDescription:
      '4K IP CCTV cameras, color night vision, NVR storage & biometric attendance systems in Faridabad & NCR. Book an on-site security survey with N4T.',
    h1: 'IP CCTV Installation & Biometric Access Control in Faridabad',
    summary:
      'Full HD and 4K IP CCTV surveillance cameras, AI perimeter intrusion detection, multi-terabyte NVR recording, and biometric attendance access systems.',
    overview: [
      'Clear, reliable video surveillance and controlled entry are essential for protecting inventory, workspaces, staff safety, and loading bays. Network 4 Technologies (N4T) provides end-to-end CCTV installation and biometric access control for offices, industrial units, schools, retail showrooms, and e-commerce warehouses across Faridabad and Delhi NCR.',
      'We deploy genuine Hikvision, CP Plus, Dahua, and Honeywell HD and 4K IP camera ecosystems featuring low-light Starlight/ColorVu night vision, IP67 weatherproof outdoor housings, two-way audio options, and AI human/vehicle line-crossing alerts that cut false motion notifications.',
      'Every N4T surveillance installation is engineered on proper PoE switching and dedicated surveillance-grade hard drives inside 16- to 64-channel NVRs, paired with secure mobile app viewing, retention planning (15 to 90+ days), and integrated fingerprint, RFID, or facial biometric attendance systems.',
    ],
    benefits: [
      'Sharp 2MP, 4MP, 5MP, and 4K IP footage with full-color low-light night visibility',
      'Concealed conduit cabling and isolated PoE power with UPS backup to prevent blind spots during power cuts',
      'Right-sized surveillance HDD and RAID NVR storage calculated for your required retention days',
      'Centralized mobile and desktop live monitoring alongside biometric attendance and door-lock logs',
    ],
    process: [
      {
        step: '01',
        title: 'Security & Blind-Spot Walk-Through',
        description:
          'We inspect entry gates, cash counters, corridors, packing stations, and perimeter lighting to determine optimal camera angles and focal lengths.',
      },
      {
        step: '02',
        title: 'Storage & Camera Architecture',
        description:
          'We calculate exact bandwidth and NVR storage capacity for 30, 45, or 90 days of continuous or motion-triggered recording.',
      },
      {
        step: '03',
        title: 'Precision Mounting & Termination',
        description:
          'Technicians mount indoor domes and IP67 outdoor bullets, pull shielded cabling, configure PoE NVRs, and integrate biometric door controllers.',
      },
      {
        step: '04',
        title: 'App Setup & Preventive Maintenance',
        description:
          'We configure secure multi-user phone and desktop playback, demonstrate footage export, and offer scheduled camera health checks under AMC.',
      },
    ],
    deliverables: [
      'IP Dome, Bullet, PTZ, and Starlight Color Night-Vision CCTV cameras',
      '16-channel to 64-channel NVRs with dedicated surveillance-grade hard drives',
      'AI smart perimeter alerts for human and vehicle intrusion filtering',
      'Face recognition, RFID card, and fingerprint biometric attendance systems',
      'Electromagnetic door access control locks and remote mobile viewing configuration',
    ],
    customerSegments: [
      'Factories, godowns & industrial gates in Faridabad and NCR',
      'E-commerce packing desks & retail billing counters (dispute verification)',
      'Corporate offices & reception access-control lobbies',
      'Schools, institutes & commercial complexes',
    ],
    brands: ['Hikvision', 'CP Plus', 'Dahua', 'Honeywell', 'eSSL', 'ZKTeco'],
    faqs: [
      {
        question: 'Should my workplace install IP CCTV cameras or analog HD cameras?',
        answer:
          'IP cameras run over CAT6 network cabling with PoE power, offer sharper 4MP/4K resolution, digital zoom clarity, and AI detection, and scale easily across larger offices and warehouses.',
      },
      {
        question: 'How many days of CCTV recording storage do you configure?',
        answer:
          'We size NVR hard drives (typically 4TB to multi-bay RAID arrays) based on camera count, resolution, frame rate, and your policy—commonly 30, 45, or 90 days of retention.',
      },
      {
        question: 'Can we monitor all Faridabad and NCR branch cameras on one phone app?',
        answer:
          'Yes. We configure encrypted P2P/static-IP viewing across Android, iOS, and Windows desktop clients with role-based access permissions.',
      },
      {
        question: 'Do you install biometric attendance integrated with door access locks?',
        answer:
          'Yes. We supply and install eSSL, ZKTeco, and Hikvision facial/fingerprint terminals connected to electromagnetic locks and attendance export software.',
      },
      {
        question: 'Do you offer maintenance contracts for existing CCTV cameras?',
        answer:
          'Yes. N4T inspects lens clarity, hard drive health, NVR time sync, power supplies, and connectors under both standalone CCTV AMC and combined IT AMC plans.',
      },
    ],
    relatedSlugs: ['networking-cabling', 'enterprise-amc', 'on-demand-it-support'],
  },
  {
    slug: 'on-demand-it-support',
    path: '/services/on-demand-it-support',
    name: 'On-Demand IT Support & Chip-Level Repair',
    shortTitle: 'On-Demand IT Support',
    badge: 'Fast SLA',
    contactOption: 'Emergency IT Support / Repair',
    metaTitle: '24x7 IT Support & Laptop Repair in Faridabad | N4T',
    metaDescription:
      '24x7 IT helpdesk, rapid on-site troubleshooting, OS & data recovery, and chip-level laptop/desktop repair in Faridabad & Delhi NCR. Call N4T now.',
    h1: 'On-Demand IT Support & Chip-Level Hardware Repair in Faridabad',
    summary:
      '24x7 remote troubleshooting, rapid on-site engineer dispatch in Faridabad and Delhi NCR, OS/antivirus remediation, and component-level hardware repair.',
    overview: [
      'A non-booting accounting PC, a corrupt server drive, a jammed network printer, or a sudden office Wi-Fi blackout can halt an entire department. Network 4 Technologies (N4T) delivers fast, dependable on-demand IT support and hardware repair across Faridabad, Gurugram, Noida, and Delhi NCR—without forcing small and mid-sized teams to maintain full-time specialist headcount.',
      'For immediate software, email, printer spooler, VPN, or Windows configuration issues, our remote helpdesk connects securely within minutes to diagnose and resolve problems without waiting for travel. When physical hardware intervention is required, field engineers arrive on site equipped with diagnostic tools and compatible spares.',
      'For out-of-warranty laptops, desktops, and server power units, our technical repair lab performs chip-level logic board diagnostics, BGA rework, hinge/screen/keyboard replacements, NVMe SSD and RAM upgrades, and deep thermal servicing using genuine OEM components—extending fleet lifespan at a fraction of replacement cost.',
    ],
    benefits: [
      '24x7 remote support desk paired with rapid on-site engineer dispatch in Faridabad & NCR',
      'Component-level repair expertise that avoids unnecessary full-motherboard or full-PC replacements',
      'Clean OS recovery, data backup verification, and business antivirus / ransomware defense',
      'Transparent upfront repair estimates before replacing any hardware part',
    ],
    process: [
      {
        step: '01',
        title: 'Instant Triage (Call / WhatsApp)',
        description:
          'Report the symptom by phone or WhatsApp; we immediately check whether remote desktop intervention can resolve the issue within minutes.',
      },
      {
        step: '02',
        title: 'On-Site Visit or Lab Diagnostics',
        description:
          'For network failures, server issues, or hardware faults, an engineer visits your premises or runs bench-level testing at our repair lab.',
      },
      {
        step: '03',
        title: 'Repair, Upgrade & Verification',
        description:
          'We complete component repair, OEM spare replacement, SSD/RAM upgrades, or OS/driver restoration and stress-test thermal and boot stability.',
      },
      {
        step: '04',
        title: 'Preventive Recommendations',
        description:
          'After resolution, we share root-cause notes and optional AMC coverage to stop recurring breakdowns.',
      },
    ],
    deliverables: [
      '24x7 remote screen-sharing IT helpdesk for Windows, Linux, and office peripherals',
      'On-site breakdown troubleshooting in Faridabad, Gurugram, Noida & Delhi NCR',
      'Chip-level motherboard, SMPS, display, battery, and hinge repairs',
      'NVMe SSD & DDR4/DDR5 RAM performance upgrades for slow office fleets',
      'Malware cleanup, endpoint security setup, and OS reinstallation with backup care',
    ],
    customerSegments: [
      'Offices without an in-house IT administrator',
      'SMEs facing urgent PC, server, or printer downtime',
      'Schools & institutes upgrading legacy computer lab fleets',
      'Professionals needing reliable laptop component repair with genuine spares',
    ],
    brands: ['Microsoft', 'Dell', 'HP', 'Lenovo', 'Intel', 'Western Digital', 'Seagate'],
    faqs: [
      {
        question: 'How fast can an N4T engineer assist during an urgent office breakdown?',
        answer:
          'Remote support begins promptly over phone/screen share, while on-site engineers cover Faridabad and Delhi NCR with priority SLA response times (typically within 2 to 4 hours for critical failures).',
      },
      {
        question: 'Can you upgrade older slow office desktops instead of replacing them?',
        answer:
          'Yes. Upgrading mechanical HDDs to NVMe/SATA SSDs and expanding RAM frequently restores multi-year productivity at a fraction of new hardware costs.',
      },
      {
        question: 'Do you handle chip-level motherboard repair for business laptops?',
        answer:
          'Yes. Our technical lab diagnoses power rails, charging ICs, SMPS units, hinges, screens, and thermal systems using authentic replacement components.',
      },
      {
        question: 'Is data confidentiality protected during laptop or PC servicing?',
        answer:
          'Yes. We advise backing up sensitive directories prior to major OS work, preserve client drives whenever feasible, and follow strict non-disclosure handling.',
      },
      {
        question: 'When should a business switch from per-visit support to an IT AMC?',
        answer:
          'Once a workplace runs 5 or more PCs, shared printers, or CCTV systems, an Annual Maintenance Contract lowers per-incident costs and adds monthly preventive checkups.',
      },
    ],
    relatedSlugs: ['enterprise-amc', 'it-hardware-sales', 'networking-cabling'],
  },
  {
    slug: 'enterprise-amc',
    path: '/services/enterprise-amc',
    name: 'Enterprise IT AMC (Annual Maintenance Contracts)',
    shortTitle: 'Enterprise AMC Support',
    badge: 'Proactive',
    contactOption: 'IT AMC Support',
    metaTitle: 'Enterprise IT AMC Company in Faridabad & NCR | N4T',
    metaDescription:
      'Comprehensive & non-comprehensive IT AMC plans for desktops, laptops, servers & CCTV in Faridabad & NCR. Calculate your annual AMC estimate with N4T.',
    h1: 'IT AMC Services Company in Faridabad & Delhi NCR',
    summary:
      'Comprehensive and non-comprehensive Annual Maintenance Contracts covering monthly preventive audits, unlimited emergency visits, SLA response, and genuine OEM parts.',
    overview: [
      'Reactive IT firefighting drains budgets and stalls teams whenever a workstation crashes, a switch hangs, or a backup fails silently. Network 4 Technologies (N4T) acts as your proactive IT operations partner through structured Annual Maintenance Contracts (AMC) tailored for offices, schools, factories, retailers, and warehouses across Faridabad, Gurugram, Noida, and Delhi NCR.',
      'We offer two transparent contract models so finance and operations leaders can pick the exact risk coverage they need: Non-Comprehensive AMC (covering scheduled monthly preventive visits, unlimited emergency labor, OS/software fixes, and faulty parts billed only on approval) and Comprehensive AMC (covering both labor and 100% genuine OEM replacement parts with standby hardware support).',
      'Every N4T AMC combines scheduled preventive health audits—disk health, thermal cleaning, OS patching, antivirus checks, and NVR recording verification—with a responsive 24x7 helpdesk and fast on-site engineer dispatch. Use our interactive AMC estimator below to preview transparent annual investment benchmarks.',
    ],
    benefits: [
      'Predictable annual IT maintenance budgeting with zero hidden callout fees',
      'Choice of Comprehensive (parts + labor) or Non-Comprehensive (preventive + labor) coverage',
      'Monthly preventive maintenance visits that catch failing drives, fans, and UPS batteries early',
      'Unified single-contract coverage spanning PCs, laptops, printers, Wi-Fi/LAN, servers, and CCTV',
    ],
    process: [
      {
        step: '01',
        title: 'Asset Inventory & Health Audit',
        description:
          'We catalog all desktops, laptops, servers, printers, switches, and CCTV cameras across your premises and record baseline hardware health.',
      },
      {
        step: '02',
        title: 'Plan Selection & SLA Agreement',
        description:
          'Choose Comprehensive or Non-Comprehensive tiers with documented response times, preventive visit schedules, and escalation contacts.',
      },
      {
        step: '03',
        title: 'Monthly Preventive Maintenance',
        description:
          'Engineers inspect storage SMART status, antivirus definitions, thermal dust buildup, patch panels, and CCTV recording retention every month.',
      },
      {
        step: '04',
        title: 'Unlimited Priority Breakdown Support',
        description:
          'Whenever an issue occurs, call or WhatsApp our 24x7 desk for instant remote assistance or rapid on-site engineer dispatch.',
      },
    ],
    deliverables: [
      'Comprehensive IT AMC (Labor + genuine OEM replacement spares + standby unit support)',
      'Non-Comprehensive IT AMC (Scheduled preventive audits + unlimited breakdown labor)',
      'Monthly preventive maintenance checklists and asset health logs',
      'Priority < 2–4 hour emergency SLA response across Faridabad & Delhi NCR',
      '24x7 remote support desk for day-to-day employee IT requests',
    ],
    customerSegments: [
      'Growing SMEs & corporate offices (10 to 250+ seats)',
      'Schools, colleges & institutional computer labs',
      'Manufacturing plants in Faridabad & industrial corridors',
      'Multi-branch retailers & e-commerce operations',
    ],
    brands: ['Dell', 'HP', 'Lenovo', 'Cisco', 'Hikvision', 'CP Plus', 'Microsoft'],
    faqs: [
      {
        question: 'What is the difference between Comprehensive and Non-Comprehensive IT AMC?',
        answer:
          'Non-Comprehensive AMC covers all preventive visits, OS/software support, and breakdown engineer labor while replacement parts are billed separately upon approval. Comprehensive AMC includes both labor and covered spare part replacements under one annual fee.',
      },
      {
        question: 'How much does an IT AMC cost per computer or CCTV camera in Faridabad?',
        answer:
          'Indicative N4T starting rates are ₹1,600/year (Non-Comprehensive) or ₹3,200/year (Comprehensive) per PC/laptop, ₹750 or ₹1,200 per CCTV camera, and ₹4,500 or ₹8,500 per server rack, adjusted after an on-site hardware age audit.',
      },
      {
        question: 'Can a single AMC cover PCs, printers, networking, and CCTV together?',
        answer:
          'Yes. Most clients prefer a unified AMC covering desktops, laptops, servers, switches, Wi-Fi, and IP CCTV cameras so one engineering team owns end-to-end uptime.',
      },
      {
        question: 'Are consumables like printer toner cartridges or physical breakage covered?',
        answer:
          'No—printer toners, paper, batteries beyond warranty life, and physical/liquid/surge damage are standard exclusions across all IT AMC agreements, though N4T supplies genuine replacements at partner rates.',
      },
      {
        question: 'How quickly do engineers respond to an emergency AMC ticket?',
        answer:
          'Remote support responds rapidly within minutes, and on-site emergency visits in Faridabad and Delhi NCR carry an SLA target under 2 to 4 hours.',
      },
    ],
    relatedSlugs: ['on-demand-it-support', 'it-hardware-sales', 'networking-cabling'],
  },
];

export function getServiceBySlug(slug: string): ServiceOffering | undefined {
  return SERVICE_OFFERINGS.find((service) => service.slug === slug);
}
