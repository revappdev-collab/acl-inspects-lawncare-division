import { asset } from "@/lib/utils";

const ai = (name: string) => asset(`img/ai/${name}`);

export type ServicePackage = {
  id: string;
  name: string;
  price: string;
  priceLabel?: string;
  features: string[];
  category: PricingCategory;
};

export type PricingCategory =
  | "Aeration"
  | "Mowing"
  | "Overseeding"
  | "Cleanups"
  | "Weeding"
  | "Mulching"
  | "Snow";

export type ServiceId =
  | "mowing"
  | "aeration"
  | "weed-control"
  | "mulching"
  | "cleanup"
  | "irrigation"
  | "tree-shrub"
  | "overseeding"
  | "snow-removal";

export type Service = {
  id: ServiceId;
  number?: number;
  title: string;
  shortTitle: string;
  categoryChip: string;
  priceFrom: string;
  customQuote?: boolean;
  blurb: string;
  description: string;
  includes: string[];
  packages: ServicePackage[];
  frequencies?: string[];
  howItWorks: string[];
  faq: { q: string; a: string }[];
  image: string;
  related: ServiceId[];
};

export const IMAGES = {
  splashBg: ai("splash-bg.jpg"),
  onboarding1: ai("onboarding-1.jpg"),
  onboarding2: ai("onboarding-2.jpg"),
  onboarding3: ai("onboarding-3.jpg"),
  homeHero: ai("home-hero.jpg"),
  serviceMowing: ai("service-mowing.jpg"),
  serviceAeration: ai("service-aeration.jpg"),
  serviceOverseeding: ai("service-overseeding.jpg"),
  serviceWeed: ai("service-weed-control.jpg"),
  serviceMulching: ai("service-mulching.jpg"),
  serviceCleanup: ai("service-cleanup.jpg"),
  serviceSnow: ai("service-snow-removal.jpg"),
  serviceIrrigation: ai("service-irrigation.jpg"),
  serviceTree: ai("service-tree-shrub.jpg"),
  serveHomeowners: ai("serve-homeowners.jpg"),
  serveCommercial: ai("serve-commercial.jpg"),
  serveHoa: ai("serve-hoa.jpg"),
  showcaseFresh: ai("showcase-fresh-cuts.jpg"),
  showcaseEdges: ai("showcase-clean-edges.jpg"),
  showcaseEquipment: ai("showcase-equipment.jpg"),
  showcaseCared: ai("showcase-cared-for-lawns.jpg"),
  aboutCrew: ai("about-crew.jpg"),
  coverageMap: ai("coverage-map-bg.jpg"),
  emptyVisits: ai("empty-visits.jpg"),
  emptyNotifications: ai("empty-notifications.jpg"),
  emptyProperties: ai("empty-properties.jpg"),
  logo: asset("img/logo.png"),
  logoWhite: asset("img/logo-w.png"),
  favicon: asset("fav-icon.png"),
} as const;

export const ONBOARDING = [
  {
    image: IMAGES.onboarding1,
    heading: "Healthy Lawns, Every Visit.",
    text: "Professional mowing, striping and edging on a schedule you can count on, weekly or bi-weekly.",
  },
  {
    image: IMAGES.onboarding2,
    heading: "Consistent Crew. Zero Guesswork.",
    text: "The same uniformed team, the same day, every visit. No no-shows, no poor-quality surprises.",
  },
  {
    image: IMAGES.onboarding3,
    heading: "Year-Round Property Care.",
    text: "From the first spring cut to winter snow removal, one accountable team handles it all.",
  },
] as const;

export const HOW_WE_WORK = [
  {
    step: "01",
    title: "Site Assessment",
    text: "We evaluate your property's specific needs, soil health and current lawn state.",
  },
  {
    step: "02",
    title: "Custom Care Plan",
    text: "A professional proposal tailored to your property's goals.",
  },
  {
    step: "03",
    title: "Precision Execution",
    text: "Our uniformed crew performs services with meticulous attention to detail.",
  },
  {
    step: "04",
    title: "Consistency Review",
    text: "We monitor results year-round so your property stays at peak health.",
  },
] as const;

export const WHO_WE_SERVE = [
  {
    id: "homeowners",
    title: "Homeowners",
    blurb:
      "Dependable lawn maintenance for homeowners who want consistent care and a well-maintained property.",
    benefits: [
      "Bi-Weekly Lawncare",
      "Fertilization and Weed Treatments",
      "Shrub and Tree Maintenance",
    ],
    image: IMAGES.serveHomeowners,
  },
  {
    id: "commercial",
    title: "Commercial",
    blurb:
      "Reliable lawn services for commercial properties needing consistent upkeep and professional attention.",
    benefits: [
      "Consistent Service",
      "Scheduled Property Care",
      "Seasonal Cleanups",
    ],
    image: IMAGES.serveCommercial,
  },
  {
    id: "hoa",
    title: "Property Managers / HOAs",
    blurb:
      "Scalable lawncare for communities and managed properties.",
    benefits: [
      "Consistent Service Plans",
      "Property-Focused Care",
      "Service Coordination and Communication",
    ],
    image: IMAGES.serveHoa,
  },
] as const;

export const SHOWCASE = [
  { id: "fresh", title: "Fresh Cuts", subtitle: "Real Lawn Care For Real Properties", image: IMAGES.showcaseFresh },
  { id: "edges", title: "Clean Edges", subtitle: "Consistent Property Maintenance", image: IMAGES.showcaseEdges },
  { id: "equipment", title: "Practical Equipment", subtitle: "Dependable lawncare tools", image: IMAGES.showcaseEquipment },
  { id: "cared", title: "Cared-For Lawns", subtitle: "Season-ready outdoor spaces", image: IMAGES.showcaseCared },
] as const;

export const TESTIMONIALS = [
  {
    name: "Michael R.",
    role: "Local Homeowner",
    quote:
      "ACL Inspects has made keeping our lawn maintained so much easier. Their consistent service means I no longer have to worry about whether the yard will be taken care of. The team is dependable, responsive, and easy to work with. It is reassuring to have a local company we can count on.",
  },
  {
    name: "Jennifer T.",
    role: "Property Owner",
    quote:
      "We appreciate the reliability ACL Inspects brings to our property maintenance. Their team keeps the lawn looking neat and handles seasonal needs without creating unnecessary hassle. Communication has been straightforward, and the service has remained consistent. Knowing our property is cared for gives us valuable peace of mind throughout the year.",
  },
  {
    name: "David M.",
    role: "Residential Client",
    quote:
      "Finding dependable lawncare was important to us, and ACL Inspects has delivered exactly that. Their bi-weekly service keeps our property looking maintained without us having to spend our weekends handling everything ourselves. The team is professional, reliable, and attentive to our needs. We are very pleased with their consistent service.",
  },
  {
    name: "Robert H.",
    role: "Commercial Client",
    quote:
      "ACL Inspects provides the consistency we need for our commercial property. Their local approach makes communication simple, and we appreciate having a company that genuinely cares about maintaining the property properly. The service is dependable, practical, and cost-effective. We can focus on our responsibilities while knowing our lawncare needs are covered.",
  },
  {
    name: "Sarah L.",
    role: "Homeowner",
    quote:
      "What stands out most about ACL Inspects is their commitment to dependable service. Our lawn receives regular attention, and seasonal maintenance helps keep the property looking cared for throughout the year. We also appreciate working with a local, family-based company that values relationships and provides the consistency we expect.",
  },
] as const;

export const FAQS = [
  {
    q: "What areas do you specifically serve?",
    a: "We provide premium care across Washington DC, South Maryland and Central Maryland.",
  },
  {
    q: "Do I need to be home for the service?",
    a: "No. The crew performs services as scheduled and you receive a notification when the visit is complete.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes, fully licensed with comprehensive liability and workers compensation insurance.",
  },
  {
    q: "How often can my lawn receive maintenance?",
    a: "Default is bi-weekly; also weekly, every 10 days, every 21 days and every 30 days.",
  },
  {
    q: "How can I pay the deposit, the remaining balance, and a tip?",
    a: "Deposits can be paid through Venmo, Zelle, or PayPal. Credit card payments are also accepted through PayPal. International clients may use PayPal as well. Please note that a 3.8% processing fee applies to PayPal payments.\n\nThe remaining balance of your service can be paid in cash or through any of the payment methods listed above. Tips can also be paid using any of these methods and are always appreciated if you enjoyed your service.",
  },
] as const;

export const WHY_CHOOSE = [
  {
    title: "Uniformed Precision",
    text: "Our professional crew arrives in marked vehicles and clean uniforms.",
  },
  {
    title: "Consistent Schedule",
    text: "We show up on the same day, every visit, with zero guesswork.",
  },
  {
    title: "Premium Equipment",
    text: "We use industrial-grade machines for the cleanest, sharpest cuts.",
  },
  {
    title: "Instant Communication",
    text: "Direct access to your property manager via phone or email.",
  },
  {
    title: "Local Expertise",
    text: "Deep understanding of DC and Maryland soil and climate patterns.",
  },
] as const;

export const PROGRAM = {
  title: "The Complete Property Care Program",
  intro:
    "Instead of chasing five vendors for five services, one ACL Inspects program handles the entire year under a single, accountable team.",
  checklist: [
    "Full property assessment and written care plan",
    "Bi-weekly or weekly precision mowing and edging",
    "Seasonal aeration, overseeding and weed control",
    "Spring/fall cleanups and professional mulching",
    "Priority scheduling for snow and storm response",
    "Direct phone/email access to your account lead",
    "Photo updates after every visit",
  ],
  yearRound: {
    title: "Year-Round Program (12-Month)",
    text: "A single continuous contract combining active seasonal maintenance (mowing and edging), turf health (fertilization and aeration) and off-season cleanups. Bundled discounts, billing spread evenly across 12 months.",
    note: "Programs from $60.00 / visit. Final pricing is customized to property size and service mix.",
  },
  whyItMatters:
    "Generic lawn services are plagued by inconsistency. ACL Inspects – Lawncare Division was built to solve the no-show and poor-quality problems once and for all.",
  result:
    "A healthier lawn, stronger curb appeal, and one accountable team from the first spring cut to winter snow removal.",
  benefits: [
    { title: "Faster Response", text: "24-hour reply" },
    { title: "Consistent Crew", text: "Same team, every visit" },
    { title: "No Surprise Invoices", text: "Clear, predictable pricing" },
    { title: "Healthier Turf Long-Term", text: "Seasonal turf programs" },
    { title: "Stronger Curb Appeal", text: "Inspector-level finish" },
    { title: "Less Vendor Management", text: "One team for the year" },
  ],
} as const;

export const BOOK_SERVICES = [
  "Lawn Maintenance",
  "Full Property Program",
  "Year-Round Program (12-Month)",
  "Mowing & Edging",
  "Aeration & Overseeding",
  "Mulching / Tree & Shrub Care",
  "Seasonal Cleanup",
  "Irrigation Management",
  "Snow & Ice Removal",
  "Other / Not Sure",
] as const;

export const FREQUENCIES = [
  "Weekly",
  "Every 10 days",
  "Bi-weekly",
  "Every 21 days",
  "Every 30 days",
  "One-time",
] as const;

export const PROPERTY_TYPES = [
  "Residential",
  "Commercial",
  "Industrial",
  "HOA / Property Manager",
  "Other",
] as const;

export const PACKAGES: ServicePackage[] = [
  {
    id: "core-aeration",
    name: "Core Aeration",
    price: "$229",
    features: ["Soil compaction relief", "Professional equipment", "Complete coverage"],
    category: "Aeration",
  },
  {
    id: "aeration-fert",
    name: "Aeration + Fertilization",
    price: "$329",
    features: ["Core Aeration", "Custom fertilizer app", "Nutrient boost"],
    category: "Aeration",
  },
  {
    id: "biweekly",
    name: "Bi-Weekly Maintenance",
    price: "$60.00",
    features: ["Professional cut", "Edging & Trimming", "Debris blowing"],
    category: "Mowing",
  },
  {
    id: "onetime",
    name: "One-Time Service",
    price: "$67.50",
    features: ["Event prep", "Professional equipment", "Fast response"],
    category: "Mowing",
  },
  {
    id: "warm-seed",
    name: "Warm Season Seeding",
    price: "$199",
    features: ["Premium seed blend", "Bare spot treatment", "Growth monitoring"],
    category: "Overseeding",
  },
  {
    id: "seed-fert",
    name: "Seeding + Fertilization",
    price: "$299",
    features: ["Warm Season Seeding", "Starter fertilizer", "Enhanced germination"],
    category: "Overseeding",
  },
  {
    id: "spring-fall",
    name: "Spring/Fall Cleanup",
    price: "$229",
    features: ["Leaf removal", "Gutter clearing basic", "Bed maintenance"],
    category: "Cleanups",
  },
  {
    id: "post-storm",
    name: "Post-Storm Recovery",
    price: "$179",
    features: ["Branch removal", "Debris cleanup", "Site assessment"],
    category: "Cleanups",
  },
  {
    id: "pro-mulch",
    name: "Professional Mulching",
    price: "$179",
    features: ["Delivery included", "Professional spreading", "Defined edges"],
    category: "Mulching",
  },
  {
    id: "manual-pull",
    name: "Manual Pulling",
    price: "$129",
    features: ["Root removal", "Detailed bed work", "Eco-friendly"],
    category: "Weeding",
  },
  {
    id: "herbicide",
    name: "Herbicide Treatment",
    price: "$129",
    features: ["Professional application", "Broadleaf target", "Fast results"],
    category: "Weeding",
  },
  {
    id: "pre-emergent",
    name: "Pre-Emergent Barrier",
    price: "$129",
    features: ["Preventative care", "Long-lasting", "Safe for grass"],
    category: "Weeding",
  },
  {
    id: "snow",
    name: "Snow Removal",
    price: "$99.00",
    features: ["Driveway & walkways", "Priority scheduling", "Ice-safe finish"],
    category: "Snow",
  },
];

export const SERVICES: Service[] = [
  {
    id: "mowing",
    number: 1,
    title: "Precision Mowing & Edging",
    shortTitle: "Professional Mowing",
    categoryChip: "Mowing",
    priceFrom: "From $60.00",
    blurb: "Precision cutting with striping patterns and detailed string trimming.",
    description:
      "Striped, professional cuts on a weekly or bi-weekly schedule with detailed string trimming and clean walkway edging every visit.",
    includes: ["Professional Cut & Striping", "Edging & Trimming", "Debris Blow-Off"],
    packages: PACKAGES.filter((p) => p.category === "Mowing"),
    frequencies: ["Weekly", "Every 10 days", "Bi-weekly", "Every 21 days", "Every 30 days"],
    howItWorks: [
      "We confirm your preferred frequency and access notes",
      "Crew arrives on your scheduled day in marked vehicles",
      "Mow, stripe, edge, trim and blow off hard surfaces",
      "You get a completion notification with photo updates",
    ],
    faq: [
      { q: "What is the default frequency?", a: "Bi-weekly is the default. Weekly and other intervals are available." },
      { q: "Do you edge every visit?", a: "Yes. Edging, trimming and debris blow-off are included every visit." },
    ],
    image: IMAGES.serviceMowing,
    related: ["aeration", "weed-control", "mulching"],
  },
  {
    id: "aeration",
    number: 2,
    title: "Aeration & Overseeding",
    shortTitle: "Core Aeration",
    categoryChip: "Turf",
    priceFrom: "From $229",
    blurb: "Relieve soil compaction and allow your lawn to breathe effectively.",
    description:
      "Relieve soil compaction and fill bare spots with custom seed blends built for the region's climate and soil.",
    includes: ["Core Aeration", "Custom Seed Blends", "Growth Monitoring"],
    packages: [
      ...PACKAGES.filter((p) => p.category === "Aeration"),
      ...PACKAGES.filter((p) => p.category === "Overseeding"),
    ],
    howItWorks: [
      "Site assessment of compaction and bare spots",
      "Core aeration across the full lawn area",
      "Optional overseeding and fertilization",
      "Growth monitoring guidance after service",
    ],
    faq: [
      { q: "When is the best time to aerate?", a: "Timing depends on grass type and season. We recommend based on your property." },
    ],
    image: IMAGES.serviceAeration,
    related: ["overseeding", "mowing", "weed-control"],
  },
  {
    id: "weed-control",
    number: 3,
    title: "Weed Control & Turf Health",
    shortTitle: "Weed Control",
    categoryChip: "Turf",
    priceFrom: "From $129",
    blurb: "Targeted herbicide and pre-emergent applications.",
    description:
      "Targeted pre-emergent and broadleaf treatments that stop weeds before they take hold.",
    includes: ["Pre-Emergent Barrier", "Broadleaf Treatment", "Turf Health Checks"],
    packages: PACKAGES.filter((p) => p.category === "Weeding"),
    howItWorks: [
      "Identify weed pressure and turf condition",
      "Select manual, herbicide or pre-emergent approach",
      "Professional application or detailed bed work",
      "Follow-up guidance for lasting results",
    ],
    faq: [
      { q: "Is treatment safe for grass?", a: "Pre-emergent options are selected to protect turf while preventing weeds." },
    ],
    image: IMAGES.serviceWeed,
    related: ["mowing", "aeration", "mulching"],
  },
  {
    id: "mulching",
    number: 4,
    title: "Mulching & Bed Care",
    shortTitle: "Premium Mulching",
    categoryChip: "Mulching",
    priceFrom: "From $179",
    blurb: "Double-shredded hardwood mulch for moisture retention and beauty.",
    description:
      "Double-shredded hardwood mulch for moisture retention and beauty, with clean, defined bed edges.",
    includes: ["Hardwood Mulch", "Defined Bed Edges", "Weed Barrier Prep"],
    packages: PACKAGES.filter((p) => p.category === "Mulching"),
    howItWorks: [
      "Measure beds and confirm mulch depth",
      "Prep edges and clear debris",
      "Deliver and spread hardwood mulch",
      "Finish with clean, defined bed lines",
    ],
    faq: [
      { q: "Is delivery included?", a: "Yes. Professional Mulching includes delivery and spreading." },
    ],
    image: IMAGES.serviceMulching,
    related: ["cleanup", "tree-shrub", "weed-control"],
  },
  {
    id: "cleanup",
    number: 5,
    title: "Seasonal Cleanup & Snow Removal",
    shortTitle: "Seasonal Cleanups",
    categoryChip: "Cleanup",
    priceFrom: "From $99.00",
    blurb: "Leaf removal, storm debris cleanup and reliable winter service.",
    description:
      "Spring and fall leaf removal, storm debris cleanup, reliable winter service for safe paths and driveways.",
    includes: ["Leaf Removal", "Storm Debris Cleanup", "Snow and Ice Response"],
    packages: [
      ...PACKAGES.filter((p) => p.category === "Cleanups"),
      ...PACKAGES.filter((p) => p.category === "Snow"),
    ],
    howItWorks: [
      "Schedule spring, fall or storm response",
      "Crew clears leaves, branches and debris",
      "Optional basic gutter clearing on cleanup packages",
      "Winter snow removal keeps paths and drives safe",
    ],
    faq: [
      { q: "Do you offer snow removal?", a: "Yes. Snow Removal starts from $99.00 with priority scheduling." },
    ],
    image: IMAGES.serviceCleanup,
    related: ["mulching", "mowing", "tree-shrub"],
  },
  {
    id: "irrigation",
    number: 6,
    title: "Irrigation Management",
    shortTitle: "Irrigation Management",
    categoryChip: "Irrigation",
    priceFrom: "Custom Quote",
    customQuote: true,
    blurb: "System maintenance for optimal hydration throughout the season.",
    description:
      "System maintenance for optimal hydration with proactive diagnostics before small leaks become big problems.",
    includes: ["System Health Checks", "Seasonal Start-Up / Shutdown", "Leak Diagnostics"],
    packages: [],
    howItWorks: [
      "Inspect zones, heads and controller settings",
      "Seasonal start-up or shutdown as needed",
      "Diagnose leaks and coverage gaps",
      "Recommend repairs and watering schedule",
    ],
    faq: [
      { q: "How is pricing set?", a: "Irrigation Management is custom-quoted based on system size and condition." },
    ],
    image: IMAGES.serviceIrrigation,
    related: ["mowing", "aeration", "weed-control"],
  },
  {
    id: "tree-shrub",
    title: "Tree & Shrub Care",
    shortTitle: "Tree & Shrub Care",
    categoryChip: "Cleanup",
    priceFrom: "Custom Quote",
    customQuote: true,
    blurb: "Professional pruning and health monitoring for your landscape.",
    description:
      "Professional pruning and health monitoring for your landscape.",
    includes: ["Professional Pruning", "Health Monitoring", "Shape & Clearance Care"],
    packages: [],
    howItWorks: [
      "Assess plant health and clearance needs",
      "Prune for structure, safety and appearance",
      "Monitor for stress or disease signs",
      "Recommend follow-up seasonal care",
    ],
    faq: [
      { q: "Is this custom priced?", a: "Yes. Tree & Shrub Care is quoted to your landscape scope." },
    ],
    image: IMAGES.serviceTree,
    related: ["mulching", "cleanup", "mowing"],
  },
  {
    id: "overseeding",
    title: "Expert Overseeding",
    shortTitle: "Expert Overseeding",
    categoryChip: "Turf",
    priceFrom: "From $199",
    blurb: "Custom seed blends to fill bare spots and thicken your turf.",
    description:
      "Custom seed blends to fill bare spots and thicken your turf with growth monitoring.",
    includes: ["Premium Seed Blend", "Bare Spot Treatment", "Growth Monitoring"],
    packages: PACKAGES.filter((p) => p.category === "Overseeding"),
    howItWorks: [
      "Identify thin and bare areas",
      "Apply climate-ready seed blends",
      "Optional starter fertilizer",
      "Monitor germination and fill-in",
    ],
    faq: [
      { q: "Can overseeding be combined with aeration?", a: "Yes. Aeration + seeding packages deliver stronger results." },
    ],
    image: IMAGES.serviceOverseeding,
    related: ["aeration", "weed-control", "mowing"],
  },
  {
    id: "snow-removal",
    title: "Snow Removal",
    shortTitle: "Snow Removal",
    categoryChip: "Snow",
    priceFrom: "From $99.00",
    blurb: "Reliable winter services for safe paths and clear driveways.",
    description:
      "Reliable winter service for safe paths and driveways when snow hits.",
    includes: ["Driveway Clearing", "Walkway Safety", "Priority Response"],
    packages: PACKAGES.filter((p) => p.category === "Snow"),
    howItWorks: [
      "Enroll in winter priority scheduling",
      "Crew responds after qualifying snowfall",
      "Clear drives and walkways",
      "Leave surfaces safer for foot and vehicle traffic",
    ],
    faq: [
      { q: "How fast do you respond?", a: "Priority scheduling helps keep paths and drives clear after storms." },
    ],
    image: IMAGES.serviceSnow,
    related: ["cleanup", "mowing", "mulching"],
  },
];

export const CORE_CATEGORIES = SERVICES.filter((s) => s.number != null).sort(
  (a, b) => (a.number ?? 0) - (b.number ?? 0),
);

export const FEATURED_PRICING = [
  PACKAGES.find((p) => p.id === "biweekly")!,
  PACKAGES.find((p) => p.id === "core-aeration")!,
  PACKAGES.find((p) => p.id === "pro-mulch")!,
];

export function getService(id: string) {
  return SERVICES.find((s) => s.id === id);
}

/** Curated gallery images for a service detail screen (hero + related visuals). */
export function getServiceGallery(serviceId: string): { src: string; label: string }[] {
  const service = getService(serviceId);
  if (!service) return [];

  const relatedImgs = service.related
    .map((id) => getService(id))
    .filter(Boolean)
    .map((s) => ({ src: s!.image, label: s!.shortTitle }));

  const common = [
    { src: IMAGES.showcaseFresh, label: "Fresh Cuts" },
    { src: IMAGES.showcaseEdges, label: "Clean Edges" },
    { src: IMAGES.showcaseEquipment, label: "Equipment" },
    { src: IMAGES.showcaseCared, label: "Cared-For Lawns" },
    { src: IMAGES.aboutCrew, label: "Our Crew" },
  ];

  const unique = new Map<string, { src: string; label: string }>();
  [
    { src: service.image, label: service.shortTitle },
    ...relatedImgs,
    ...common,
  ].forEach((item) => {
    if (!unique.has(item.src)) unique.set(item.src, item);
  });

  return Array.from(unique.values()).slice(0, 6);
}
