import type { LucideIcon } from "lucide-react";
import {
  ArrowLeftRight,
  Building2,
  Calculator,
  CalendarRange,
  ClipboardList,
  Compass,
  DraftingCompass,
  HardHat,
  Handshake,
  KeyRound,
  Landmark,
  Leaf,
  ListChecks,
  Map,
  PenTool,
  Ruler,
  Scale,
  Stamp,
  Truck,
  Users,
  Waves,
  Zap,
  Droplets,
  Home,
  Route,
  Fence,
  Trees,
  Factory,
  FileText,
  FolderOpen,
  Gavel,
  Layers,
  TestTube2,
} from "lucide-react";

export const PHONE_LINES = [
  {
    title: "Construction related queries",
    prompt: "Hello Nirmata Group, I have a construction related query.",
    phones: [
      { display: "+91 78920 20583", tel: "+917892020583" },
      { display: "+91 91643 47403", tel: "+919164347403" },
    ],
  },
  {
    title: "Legal consultancy services",
    prompt: "Hello Nirmata Group, I wish to consult the legal desk.",
    phones: [
      { display: "+91 91642 14944", tel: "+919164214944" },
      { display: "+91 96111 57730", tel: "+919611157730" },
    ],
  },
  {
    title: "INCHARA Home Products",
    prompt: "Hello Nirmata Group, I would like the price of an INCHARA Home Product.",
    phones: [
      { display: "+91 91875 96374", tel: "+919187596374" },
      { display: "+91 97400 81540", tel: "+919740081540" },
    ],
  },
] as const;

export const ADDRESS =
  "Sy. No. 283/2, Ground Floor, H. No. 1328, Sambra Airport Main Road, Mutaga Post, Belagavi – 590016.";

export const EMAIL = "groupnirmata@gmail.com";
export const WEB = "www.nirmatagroup.co.in";
export const WEB_HREF = "https://www.nirmatagroup.co.in";
export const GST = "29AVMPN5153E1ZB";

export const ABOUT_PARAS = [
  "We are a collaborative practice of engineers, contractors and legal advisors, bringing every aspect of a project together under one roof. From land surveying, planning and design to execution, contracts, documentation and legal matters, we ensure that every stage is connected and coordinated within a single professional team — rather than being fragmented across different offices.",
  "Headquartered in Belagavi, we are actively undertaking government, institutional and private-sector projects across various cities and regions of Karnataka. Our work spans projects of different scales and complexities, supported by a multidisciplinary team that understands the complete picture.",
  "With the people who plan, design, execute and safeguard the legal and contractual aspects working together, our clients benefit from continuity, accountability and a shared understanding of every project.",
] as const;

export const ABOUT_CLOSE = "One team. Multiple disciplines. Across Karnataka. One unified approach to getting things done.";

export const HISTORY = [
  {
    title: "A Belagavi practice",
    text: "Nirmata Group works from Belagavi, on Sambra Airport Main Road, Mutaga. The practice brings engineers, contractors and legal advisors into one office, so a project is not split across different firms.",
  },
  {
    title: "Works across Karnataka",
    text: "The team takes up government, institutional and private projects in Belagavi and in other cities of Karnataka. Clients include PWD, BUDA, the City Corporation, the Tourism Department, smart-city programmes and private developers.",
  },
  {
    title: "From the drawing to the court file",
    text: "The work began with surveying, design, estimation and site execution. Legal work sits with the same team: construction contracts, arbitration, documents and personal court matters, so the people who build also keep the record.",
  },
  {
    title: "Inchara, with the women's groups",
    text: "Alongside the construction practice, Nirmata Group supports Inchara Organic Home Products. Women's self-help groups in Belagavi and nearby districts prepare spices, millets, oil, personal care, home care and pooja items in small batches.",
  },
] as const;

export const ABOUT_ROLES = [
  {
    title: "Engineers",
    text: "Surveying, soil tests, planning, detailed project reports, architectural and structural design, estimation, costing and consultation.",
    image: "/photos/display/team-engineer-11.webp",
    alt: "Two Nirmata Group engineers in formals, reviewing a drawing on site",
  },
  {
    title: "Contractors",
    text: "Sub contract, item rate and back-to-back execution, with manpower and machinery for buildings, roads, drainage and allied works.",
    image: "/photos/display/team-contractor-4.webp",
    alt: "Two contractors, one in a green helmet and one in a white helmet, standing and directing labourers on site",
  },
  {
    title: "Legal advisors",
    text: "Construction-related legal services, arbitration, documentation, and personal court matters.",
    image: "/photos/display/team-advocates-4.webp",
    alt: "Two legal advisors standing and facing the camera, with the third seated in front",
  },
] as const;

export const VISION =
  "To be a preferred and trusted infrastructure partner, known for engineering excellence, quality execution and long-term value creation.";

export const MISSION =
  "To deliver sustainable, safe and cost-effective construction and consultancy solutions through innovation, professionalism and client commitment.";

export type Named = { title: string; icon: LucideIcon; note?: string };

export const CORE_SERVICES: Named[] = [
  { title: "Engineering Consultancy", icon: DraftingCompass },
  { title: "Construction & Project Management", icon: HardHat },
  { title: "Contracting & Execution", icon: Building2 },
  { title: "Legal Advisory & Compliance", icon: Scale },
  { title: "Project Planning & Estimation", icon: ClipboardList },
  { title: "Official Coordination & Approvals", icon: Stamp },
  { title: "Surveying & Site Services", icon: Map },
  { title: "Architectural & Structural Design", icon: Compass },
];

export const SPECIALIZED: Named[] = [
  { title: "Surveying & Site Mapping", icon: Map },
  { title: "Planning & Project Scheduling", icon: CalendarRange },
  { title: "Estimation (BOQ & Rate Analysis)", icon: Calculator },
  { title: "Design & Engineering", icon: PenTool },
  { title: "Architectural Design & Approvals", icon: Landmark },
  { title: "Structural Design & Analysis", icon: Ruler },
  { title: "Manpower Supply", icon: Users },
  { title: "Machinery Supply", icon: Truck },
  { title: "Turnkey Projects (Design to Handover)", icon: KeyRound },
  { title: "Sub Contracting", icon: Handshake },
  { title: "Back to Back Contracting (Principal to Principal)", icon: ArrowLeftRight },
  { title: "Item Rate Contracting (IRC)", icon: ListChecks },
  { title: "Sq.Ft. Rate Contracting (Turnkey / Package)", icon: Building2 },
];

export type SectorGroup = "Buildings" | "Roads" | "Drainage" | "Utilities" | "Land & water";

export type Sector = {
  title: string;
  group: SectorGroup;
  blurb: string;
  image: string;
  icon: LucideIcon;
};

export const SECTORS: Sector[] = [
  {
    title: "Building Construction",
    group: "Buildings",
    blurb: "Institutional, commercial, industrial and residential buildings.",
    image: "/photos/display/building.webp",
    icon: Building2,
  },
  {
    title: "Framed Fabrication",
    group: "Buildings",
    blurb: "Design, fabrication and erection of steel structures and industrial sheds.",
    image: "/photos/display/steel.webp",
    icon: Factory,
  },
  {
    title: "Bitumen Road",
    group: "Roads",
    blurb: "Construction of bituminous roads including subgrade, base and wearing course.",
    image: "/photos/display/bitumen.webp",
    icon: Route,
  },
  {
    title: "CC Road",
    group: "Roads",
    blurb: "Rigid concrete roads for durable and low-maintenance infrastructure.",
    image: "/photos/display/cc-road.webp",
    icon: Fence,
  },
  {
    title: "SWD Drain",
    group: "Drainage",
    blurb: "Storm water drainage systems, collection drains, culverts and allied works.",
    image: "/photos/display/drain.webp",
    icon: Waves,
  },
  {
    title: "UGD",
    group: "Drainage",
    blurb: "Underground drainage networks, sewer lines, manholes and associated structures.",
    image: "/photos/display/ugd.webp",
    icon: Droplets,
  },
  {
    title: "Landscaping",
    group: "Land & water",
    blurb: "Horticulture, hardscaping, green zones and site development.",
    image: "/photos/display/landscape.webp",
    icon: Trees,
  },
  {
    title: "Lake Redevelopment",
    group: "Land & water",
    blurb:
      "Rejuvenation, desilting, bund strengthening, waterfront development and eco-restoration.",
    image: "/photos/display/lake.webp",
    icon: Waves,
  },
  {
    title: "Electrical Works",
    group: "Utilities",
    blurb: "Internal and external electrification, LT/HT works, street lighting and utilities.",
    image: "/photos/display/electrical.webp",
    icon: Zap,
  },
  {
    title: "Plumbing Works",
    group: "Utilities",
    blurb: "Water supply, sanitary systems, pumping and allied plumbing services.",
    image: "/photos/display/plumbing.webp",
    icon: Droplets,
  },
  {
    title: "Real Estate",
    group: "Buildings",
    blurb: "Development, construction and marketing of residential and commercial properties.",
    image: "/photos/display/realestate.webp",
    icon: Home,
  },
  {
    title: "Plot Layout & Development",
    group: "Land & water",
    blurb:
      "Land development, layout planning, roads, drains, water supply, utilities and allied infrastructure.",
    image: "/photos/display/plots.webp",
    icon: Leaf,
  },
];

export const SECTOR_FILTERS = ["All", "Buildings", "Roads", "Drainage", "Utilities", "Land & water"] as const;

export const MODELS = [
  { title: "Turnkey Projects (Design to Handover)", image: "/photos/works/turnkey.webp" },
  { title: "Item Rate Contracting (IRC)", image: "/photos/works/item-rate-2.webp" },
  { title: "Sq.Ft. Rate Contracting (Turnkey / Package)", image: "/photos/works/sqft.webp" },
  { title: "Sub Contracting", image: "/photos/works/subcontract-2.webp" },
  { title: "Back to Back Contracting (Principal Agency to Principal Agency)", image: "/photos/works/back-to-back.webp" },
  { title: "Manpower Supply", image: "/photos/works/manpower-2.webp" },
  { title: "Machinery Supply & Deployment", image: "/photos/works/machinery.webp" },
] as const;

export const DEPARTMENTS = [
  { title: "Smart City Projects", note: "Urban infrastructure programmes" },
  { title: "BUDA", note: "Belagavi Urban Development Authority" },
  { title: "PWD", note: "Public Works Department" },
  { title: "Tourism Department", note: "Tourism works and facilities" },
  { title: "City Corporation", note: "Municipal Corporation" },
  { title: "Private Sector", note: "Developers and institutions" },
] as const;

export const REASONS = [
  { title: "Experienced & Multidisciplinary Team", icon: Users },
  { title: "End-to-End Solutions", icon: KeyRound },
  { title: "Quality, Safety & Compliance", icon: Scale },
  { title: "Timely Execution", icon: CalendarRange },
  { title: "Cost-Effective & Reliable", icon: Calculator },
  { title: "Strong Coordination & Approvals", icon: Stamp },
] as const;

export const GALLERY = [
  { src: "/photos/display/building.webp", label: "Institutional buildings" },
  { src: "/photos/display/bitumen.webp", label: "Bitumen roads" },
  { src: "/photos/display/landscape.webp", label: "Landscaping" },
  { src: "/photos/display/lake.webp", label: "Lake redevelopment" },
  { src: "/photos/display/steel.webp", label: "Framed fabrication" },
] as const;

export const NAV = [
  { id: "engineering", href: "/engineering", label: "Engineering Services", short: "Engineering" },
  { id: "construction", href: "/construction", label: "Construction Services", short: "Construction" },
  { id: "legal", href: "/legal", label: "Legal Services", short: "Legal" },
  { id: "tools", href: "/tools", label: "Engineering Tools", short: "Tools" },
  { id: "products", href: "/products", label: "Products", short: "Products" },
] as const;

export const INFRASUITE = {
  label: "InfraSuite",
  href: "https://infrasuite-preview.emergent.host",
  summary:
    "An integrated digital workspace for civil engineering professionals, contractors and consultants.",
} as const;

export type DeskId = (typeof NAV)[number]["id"];

export type DeskItem = {
  title: string;
  summary: string;
  icon: LucideIcon;
  image?: string;
};

export const DESKS: {
  id: DeskId;
  label: string;
  short: string;
  lead: string;
  items: DeskItem[];
}[] = [
  {
    id: "engineering",
    label: "Engineering Services",
    short: "Engineering",
    lead: "The engineering sequence, from the first line estimate through testing.",
    items: [
      { title: "Line Estimate", summary: "A first cost line, prepared before the detailed work is taken up.", icon: Calculator, image: "/photos/works/line-estimate-2.webp" },
      { title: "Surveying", summary: "Land and site survey, mapping and setting out.", icon: Map, image: "/photos/works/surveying-2.webp" },
      { title: "Soil Test", summary: "Soil investigation for the foundation and the structural design.", icon: TestTube2, image: "/photos/works/soil-test-2.webp" },
      { title: "DPR", summary: "Detailed Project Report for sanction and execution.", icon: FileText, image: "/photos/works/dpr.webp" },
      { title: "Planning", summary: "Programme and sequence of the works, from brief to site.", icon: CalendarRange, image: "/photos/works/planning-2.webp" },
      { title: "Design", summary: "Architectural and structural design for the project.", icon: Landmark, image: "/photos/works/design-2.webp" },
      { title: "Drawing and Detailed Estimate", summary: "Working drawings with the detailed estimate and bill of quantities.", icon: Ruler, image: "/photos/works/drawing-estimate.webp" },
      { title: "Consultation", summary: "Engineering advice through planning, design and execution.", icon: PenTool, image: "/photos/works/consultation-2.webp" },
      { title: "PMC", summary: "Project management consultancy, checking progress against the drawings.", icon: HardHat, image: "/photos/works/pmc-2.webp" },
      { title: "Material Testing", summary: "Testing of concrete, steel and other materials used in the works.", icon: Layers, image: "/photos/works/material-testing.webp" },
      { title: "Lab Testing", summary: "Laboratory tests, including compressive strength, with certificates.", icon: TestTube2, image: "/photos/works/lab-testing-2.webp" },
    ],
  },
  {
    id: "construction",
    label: "Construction Services",
    short: "Construction",
    lead: "The works, in the order they are taken up on site.",
    items: [
      { title: "Site Enabling", summary: "Clearing, access and temporary arrangements before the permanent works.", icon: Truck, image: "/photos/works/site-enabling-2.webp" },
      { title: "Setting Out", summary: "Marking the works on the ground from the drawings.", icon: Map, image: "/photos/works/setting-out-2.webp" },
      { title: "Foundation", summary: "Excavation, reinforcement and the foundation.", icon: Layers, image: "/photos/works/foundation-2.webp" },
      { title: "Building Construction", summary: "Institutional, commercial, industrial and residential buildings.", icon: Building2, image: "/photos/display/building.webp" },
      { title: "Framed Fabrication", summary: "Steel structures and industrial sheds, fabricated and erected.", icon: Factory, image: "/photos/display/steel.webp" },
      { title: "Bitumen Road", summary: "Subgrade, base and wearing course for bituminous roads.", icon: Route, image: "/photos/display/bitumen.webp" },
      { title: "CC Road", summary: "Rigid concrete roads.", icon: Fence, image: "/photos/display/cc-road.webp" },
      { title: "SWD Drain", summary: "Storm water drains, culverts and allied works.", icon: Waves, image: "/photos/display/drain.webp" },
      { title: "UGD", summary: "Underground drainage, sewer lines and manholes.", icon: Droplets, image: "/photos/display/ugd.webp" },
      { title: "Plumbing Works", summary: "Water supply, sanitary lines and pumping.", icon: Droplets, image: "/photos/display/plumbing.webp" },
      { title: "Electrical Works", summary: "Internal and external electrification, LT and HT, and street lighting.", icon: Zap, image: "/photos/display/electrical.webp" },
      { title: "Landscaping", summary: "Horticulture, hardscape and finishing of the open areas.", icon: Trees, image: "/photos/display/landscape.webp" },
    ],
  },
  {
    id: "legal",
    label: "Legal Services",
    short: "Legal",
    lead: "Construction-related legal work, arbitration, documents, and personal court matters.",
    items: [
      {
        title: "Construction Related Legal Services",
        summary: "Legal services for construction contracts, claims and project works.",
        icon: HardHat,
        image: "/photos/works/chamber.webp",
      },
      {
        title: "Arbitration",
        summary: "Arbitration of disputes arising from contracts and project works.",
        icon: Gavel,
        image: "/photos/works/arbitration-sitting.webp",
      },
      {
        title: "Documentation Maintaining",
        summary: "Maintaining project and legal documents through the matter.",
        icon: FolderOpen,
        image: "/photos/works/women-documents.webp",
      },
      {
        title: "Personal Court Matters",
        summary: "Personal court matters, taken up on instruction and conducted through the court.",
        icon: Scale,
        image: "/photos/works/court-hearing.webp",
      },
    ],
  },
];

export const PRODUCT_RANGE = {
  title: "INCHARA Products",
  brand: "Nirmata Groups",
  background: [
    "Nirmata Groups presents INCHARA Home Products. The range is prepared with women's self-help groups in Belagavi and the districts around it, in small batches and by local methods.",
    "INCHARA Products is a master catalogue in four groups: food, chemical-free personal care, organic home care and pooja.",
    "The making stays with the women. Nirmata Groups helps with coordination, packing and reaching homes and institutions that want these goods from a known source in this region.",
  ],
  groups: [
    {
      title: 'INCHARA Food Products',
      note: 'INCHARA Spices for the daily pot, millets for batter and malt, and groundnut and sesame oil. Ground and packed in small batches.',
      items: [
        { name: 'Turmeric Powder', note: 'INCHARA Spices', image: '/photos/products/turmeric.webp' },
        { name: 'Red Chilli Powder', note: 'INCHARA Spices', image: '/photos/products/chilli.webp' },
        { name: 'Coriander Powder', note: 'INCHARA Spices', image: '/photos/products/coriander.webp' },
        { name: 'Garam Masala', note: 'INCHARA Spices', image: '/photos/products/garam-masala.webp' },
        { name: 'Sambar Powder', note: 'INCHARA Spices', image: '/photos/products/sambar-powder.webp' },
        { name: 'Rasam Powder', note: 'INCHARA Spices', image: '/photos/products/rasam-powder.webp' },
        { name: 'Biryani Masala', note: 'INCHARA Spices', image: '/photos/products/biryani-masala.webp' },
        { name: 'Cumin Powder', note: 'INCHARA Spices', image: '/photos/products/cumin.webp' },
        { name: 'Coconut Powder', note: 'INCHARA Spices', image: '/photos/products/coconut.webp' },
        { name: 'Millet Mix', note: 'Millets', image: '/photos/products/millet-mix.webp' },
        { name: 'Ragi', note: 'Millets', image: '/photos/products/ragi.webp' },
        { name: 'Ragi Malt', note: 'Millets', image: '/photos/products/ragi-malt.webp' },
        { name: 'Groundnut Oil', note: 'Oil', image: '/photos/products/groundnut-oil.webp' },
        { name: 'Sesame Oil', note: 'Oil', image: '/photos/products/sesame-oil.webp' },
      ],
    },
    {
      title: 'INCHARA Chemical Free Personal Care',
      note: 'Bath and hair care made with herbs, without added chemicals. Soap, shampoo, oil and wash for everyday use.',
      items: [
        { name: 'Herbal Bathing Soap', note: 'Herbal Bathing Soap', image: '/photos/products/soap.webp' },
        { name: 'Ayurvedic Shampoo', note: 'Ayurvedic Shampoo', image: '/photos/products/shampoo.webp' },
        { name: 'Hair Conditioner', note: 'Hair Conditioner', image: '/photos/products/conditioner.webp' },
        { name: 'Moisturising Lotion', note: 'Moisturising Lotion', image: '/photos/products/lotion.webp' },
        { name: 'Herbal Hair Oil', note: 'Herbal Hair Oil', image: '/photos/products/hair-oil.webp' },
        { name: 'Face Wash', note: 'Face Wash', image: '/photos/products/face-wash.webp' },
        { name: 'Handwash', note: 'Handwash', image: '/photos/products/handwash.webp' },
        { name: 'Body Wash', note: 'Body Wash', image: '/photos/products/body-wash.webp' },
        { name: 'Aloe Vera Gel', note: 'Aloe Vera Gel', image: '/photos/products/aloe-gel.webp' },
        { name: 'Perfume / Body Spray', note: 'Perfume / Body Spray', image: '/photos/products/perfume.webp' },
      ],
    },
    {
      title: 'INCHARA Organic Home Care',
      note: 'Floor, toilet, glass, dishwash and laundry care for the house, made for regular use.',
      items: [
        { name: 'White Phenyl', note: 'White Phenyl', image: '/photos/products/phenyle.webp' },
        { name: 'Black Phenyl', note: 'Black Phenyl', image: '/photos/products/black-phenyl.webp' },
        { name: 'Floor Cleaner', note: 'Floor Cleaner', image: '/photos/products/floor-cleaner.webp' },
        { name: 'Toilet Cleaner', note: 'Toilet Cleaner', image: '/photos/products/toilet-cleaner.webp' },
        { name: 'Glass Cleaner', note: 'Glass Cleaner', image: '/photos/products/glass-cleaner.webp' },
        { name: 'Liquid Detergent', note: 'Liquid Detergent', image: '/photos/products/liquid-detergent.webp' },
        { name: 'Washing Powder', note: 'Washing Powder', image: '/photos/products/washing-powder.webp' },
        { name: 'Dishwash Liquid', note: 'Dishwash Liquid', image: '/photos/products/dishwash-liquid.webp' },
        { name: 'Dishwash Bar', note: 'Dishwash Bar', image: '/photos/products/dishwash-bar.webp' },
        { name: 'Room Freshener', note: 'Room Freshener', image: '/photos/products/freshener.webp' },
      ],
    },
    {
      title: 'INCHARA Pooja Products',
      note: 'Wicks, agarbatti, dhoop, camphor, kumkum, oil and havan items for the lamp and the altar.',
      items: [
        { name: 'Cotton Wicks (Pooja Batti)', note: 'Cotton Wicks (Pooja Batti)', image: '/photos/products/wicks.webp' },
        { name: 'Agarbatti (Incense Sticks)', note: 'Agarbatti (Incense Sticks)', image: '/photos/products/agarbatti.webp' },
        { name: 'Dhoop Sticks', note: 'Dhoop Sticks', image: '/photos/products/dhoop.webp' },
        { name: 'Camphor (Kapoor)', note: 'Camphor (Kapoor)', image: '/photos/products/kapoor.webp' },
        { name: 'Haldi Powder', note: 'Haldi Powder', image: '/photos/products/haldi.webp' },
        { name: 'Kumkum', note: 'Kumkum', image: '/photos/products/kumkum.webp' },
        { name: 'Pooja Oil', note: 'Pooja Oil', image: '/photos/products/pooja-oil.webp' },
        { name: 'Ghee Wicks', note: 'Ghee Wicks', image: '/photos/products/ghee-wicks.webp' },
        { name: 'Sambrani Cups', note: 'Sambrani Cups', image: '/photos/products/sambrani.webp' },
        { name: 'Havan Samagri', note: 'Havan Samagri', image: '/photos/products/havan.webp' },
      ],
    },
  ],
} as const;
