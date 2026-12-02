export const SITE_CONFIG = {
  brandName: 'N4T - Network 4 Technologies',
  shortName: 'N4T',
  // TODO: Confirm exact registered legal business name (e.g. Proprietorship / LLP / Pvt. Ltd.)
  legalName: 'Network 4 Technologies',
  tagline: 'Comprehensive IT Solutions',
  siteUrl: 'https://www.n4t.in',
  // TODO: Confirm full street/building address and exact GPS coordinates for LocalBusiness schema & map embed
  address: {
    streetAddress: 'TODO: Add street/office address, Faridabad',
    locality: 'Faridabad',
    region: 'Haryana',
    postalCode: '121003',
    countryCode: 'IN',
    countryName: 'India',
    display: 'Faridabad, Haryana - 121003, India',
  },
  serviceAreas: [
    'Faridabad',
    'Gurugram',
    'Noida',
    'Greater Noida',
    'Delhi NCR',
    'India',
  ],
  phones: [
    {
      label: 'Primary Support',
      display: '+91 7988678921',
      href: 'tel:+917988678921',
      schemaValue: '+91-7988678921',
    },
    {
      label: 'Sales & AMC',
      display: '+91 8901996668',
      href: 'tel:+918901996668',
      schemaValue: '+91-8901996668',
    },
  ],
  emails: [
    {
      label: 'Primary Inquiry',
      display: 'sbdubey@n4t.in',
      href: 'mailto:sbdubey@n4t.in',
    },
    {
      label: 'Support Desk',
      display: 'support@n4t.in',
      href: 'mailto:support@n4t.in',
    },
  ],
  whatsappUrl: 'https://wa.me/message/PTHIABDDRPO4E1',
  openingHoursDisplay: '24 Hours / 7 Days a Week',
  openingHoursSchema: 'Mo-Su 00:00-23:59',
  socialProfiles: {
    facebook: 'https://www.facebook.com/share/18TkvtUrdH/',
    youtube: 'https://youtube.com/@n4t_sbdubey?si=SdEoRMF7ooqNMeEt',
    instagram: 'https://www.instagram.com/network4technologies?stkn=MWQ4ajNjMGZoZWMzZw==',
    // TODO: Add verified LinkedIn Company Page URL and Google Business Profile URL
    linkedin: '',
    googleBusinessProfile: '',
  },
} as const;
