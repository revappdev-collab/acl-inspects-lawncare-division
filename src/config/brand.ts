/** Single source of truth for editable brand/offer/contact config. */

export const BRAND = {
  name: "ACL Inspects",
  division: "Lawncare Division",
  fullName: "ACL Inspects – Lawncare Division",
  tagline: "Healthy Lawns. Clean Properties. Year-Round Care.",
  heroOverline: "Premium Property Maintenance",
  heroHeading: "Reliable Lawn Care That Works Around Your Needs.",
  heroSubtext:
    "As a professional lawn care company, ACL delivers dependable, consistent property maintenance designed to give local homeowners peace of mind.",
  footerLine:
    "Serving DC and Maryland. Inspector-level precision in every visit.",
} as const;

export const CONTACT = {
  callDisplay: "(844) 225-6776",
  callTel: "8442256776",
  textDisplay: "(301) 265-3636",
  textSms: "3012653636",
  email: "backoffice@aclinspects.com",
  officeLines: [
    "5557 Baltimore Avenue",
    "Suite 500-1088",
    "Hyattsville, MD 20781",
  ],
  officeOneLine:
    "5557 Baltimore Avenue, Suite 500-1088, Hyattsville, MD 20781",
  mapsQuery:
    "5557 Baltimore Avenue, Suite 500-1088, Hyattsville, MD 20781",
  callTextLabel: "Text or Call – Get an Instant Reply",
  hours: "Mon–Sat · 7:00 AM – 6:00 PM",
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    linkedin: "https://www.linkedin.com/",
  },
} as const;

/** Edit this offer in one place — used by OfferBanner. */
export const OFFER = {
  badge: "Limited Offer",
  title: "Buy 3 Lawncare Services, Get the 4th FREE",
  subtext: "To avail this discount, call or text us.",
  enabled: true,
} as const;

export const COVERAGE = {
  headline: "Do We Cover Your Neighborhood?",
  description:
    "We proudly serve Prince George's, Charles, Calvert, and Anne Arundel Counties, plus the District of Columbia.",
  areas: [
    "Prince George's County, MD",
    "Charles County, MD",
    "Calvert County, MD",
    "Anne Arundel County, MD",
    "Washington, DC",
  ],
  /** Sample covered ZIPs for live-check demo (expand as needed). */
  coveredZips: [
    "20781",
    "20782",
    "20783",
    "20784",
    "20785",
    "20740",
    "20737",
    "20770",
    "20706",
    "20716",
    "20720",
    "20721",
    "20774",
    "20772",
    "20735",
    "20601",
    "20602",
    "20603",
    "20613",
    "20646",
    "20601",
    "20607",
    "20714",
    "20732",
    "20736",
    "20754",
    "20758",
    "20764",
    "20778",
    "20779",
    "21012",
    "21032",
    "21035",
    "21037",
    "21054",
    "21060",
    "21061",
    "21108",
    "21113",
    "21114",
    "21122",
    "21144",
    "21401",
    "21403",
    "20001",
    "20002",
    "20003",
    "20007",
    "20008",
    "20009",
    "20010",
    "20011",
    "20012",
    "20015",
    "20016",
    "20017",
    "20018",
    "20019",
    "20020",
  ],
} as const;

export const STATS = [
  { value: "100%", label: "Reliability Rate" },
  { value: "24h", label: "Response Time" },
] as const;

export const PAYMENTS = {
  methods: ["Venmo", "Zelle", "PayPal"] as const,
  paypalFeeNote:
    "A 3.8% processing fee applies to PayPal payments. Credit cards are accepted through PayPal.",
  balanceNote:
    "The remaining balance of your service can be paid in cash or through any of the payment methods listed above.",
  tipNote:
    "Tips can also be paid using any of these methods and are always appreciated if you enjoyed your service.",
} as const;
