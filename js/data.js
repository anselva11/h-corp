/**
 * ============================================================================
 * HANSAI CORP — Centralized Corporate Content Store
 * ============================================================================
 * Update this file to manage portfolio companies, corporate governance pillars,
 * sustainability initiatives, presence tiers, and News & Insights entries.
 * ============================================================================
 */

export const CORPORATE_PROFILE = {
  name: 'HANSAI CORP',
  headquarters: 'Jakarta, Indonesia',
  tagline: 'Building Businesses. Connecting Industries. Creating Growth.',
  heroHeadline: 'BUILDING A STRONGER FUTURE THROUGH DIVERSIFIED BUSINESSES.',
  heroSummary:
    'Hansai Corp is an Indonesian diversified business group committed to building sustainable businesses, connecting industries, and creating long-term economic value across multiple sectors.',
  vision:
    'To become a respected Indonesian business group with sustainable growth, strong corporate governance, and international competitiveness.',
  mission: [
    'Develop competitive businesses across strategic industries.',
    'Build financially healthy and professionally managed companies.',
    'Establish strong national and international partnerships.',
    'Create long-term value for stakeholders.',
    "Contribute to Indonesia's economic development."
  ],
  values: [
    {
      title: 'Integrity',
      description:
        'Upholding transparent governance, regulatory compliance, and ethical accountability across every holding decision and operating company.'
    },
    {
      title: 'Professionalism',
      description:
        'Applying disciplined institutional management, structured financial oversight, and consistent execution standards across all divisions.'
    },
    {
      title: 'Excellence',
      description:
        'Pursuing operational reliability, engineering rigor, and continuous improvement across industrial, infrastructure, and trade services.'
    },
    {
      title: 'Collaboration',
      description:
        'Fostering synergy across operating subsidiaries while building durable alliances with national institutions and international partners.'
    },
    {
      title: 'Sustainability',
      description:
        'Integrating renewable energy, responsible resource processing, and resilient infrastructure into long-term capital deployment.'
    },
    {
      title: 'Long-Term Growth',
      description:
        'Prioritizing enduring enterprise value, balance-sheet resilience, and intergenerational economic contribution over short-term gains.'
    }
  ]
};

/**
 * Verified Holding Portfolio (5 Operating Companies)
 */
export const PORTFOLIO_COMPANIES = [
  {
    id: 'hansai-freight',
    number: '01',
    name: 'HANSAI FREIGHT',
    legalName: 'Hansai Transindo Logistics',
    industry: 'Freight Forwarding & Logistics',
    shortTag: 'Global Freight & Logistics',
    website: 'https://hansaifreight.vercel.app/',
    image:
      'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Container shipping port and international freight logistics terminal',
    description:
      'Provides international sea and air freight forwarding, cargo transportation, shipping coordination, customs brokerage, warehousing, and integrated logistics services connecting domestic industry with global trade routes.',
    capabilities: [
      'International Sea & Air Freight Forwarding',
      'Customs Brokerage & Trade Documentation',
      'Cargo Consolidation & Shipping Coordination',
      'Warehousing & Regional Distribution'
    ]
  },
  {
    id: 'emerald-energies',
    number: '02',
    name: 'EMERALD ENERGIES',
    legalName: 'Emerald Energies Infrastructure',
    industry: 'Energy & Infrastructure',
    shortTag: 'Renewable & Power Systems',
    website: 'https://emeraldenergies.vercel.app/',
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Utility-scale solar energy and electrical power infrastructure array',
    description:
      'Delivers renewable energy, solar power systems, electrical infrastructure, battery energy storage systems (BESS), engineering, and integrated energy project solutions for industrial, commercial, and utility-scale applications.',
    capabilities: [
      'Solar Power Systems & PV Integration',
      'Electrical & High-Voltage Infrastructure',
      'Battery Energy Storage Systems (BESS)',
      'Engineering, Procurement & Energy Solutions'
    ]
  },
  {
    id: 'wijaya-construction',
    number: '03',
    name: 'WIJAYA CONSTRUCTION',
    legalName: 'PT Wijaya Construction Solusindo',
    industry: 'Construction & Infrastructure',
    shortTag: 'Civil & Precast Engineering',
    website: 'https://wijayaconstruction.vercel.app/',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Heavy civil engineering and highway infrastructure construction project',
    description:
      'Executes civil construction, precast concrete solutions, civil engineering, toll road infrastructure, and integrated infrastructure development to strengthen national connectivity and industrial capacity across Indonesia.',
    capabilities: [
      'Commercial & Industrial Construction',
      'Precast Concrete Engineering & Supply',
      'Toll Road & Highway Infrastructure',
      'Civil Engineering & Project Management'
    ]
  },
  {
    id: 'global-expor-indonesia',
    number: '04',
    name: 'GLOBAL EXPOR INDONESIA',
    legalName: 'PT Global Expor Indonesia',
    industry: 'International Trade & Export-Import',
    shortTag: 'Cross-Border Trade & Sourcing',
    website: 'https://globalexporindonesia.com/',
    image:
      'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'International export cargo vessel and global maritime trade operations',
    description:
      'Facilitates international trading, export-import services, verified supplier and buyer connections, undername export-import services, and export-grade Indonesian commodity sourcing for global commercial partners.',
    capabilities: [
      'International Trading & Export-Import',
      'Verified Supplier & Buyer Connections',
      'Undername Export-Import Facilitation',
      'Export Quality Control & Compliance'
    ]
  },
  {
    id: 'agrinusa-industries',
    number: '05',
    name: 'AGRINUSA INDUSTRIES',
    legalName: 'PT Agrinusa Industri Indonesia',
    industry: 'Agribusiness & Industry',
    shortTag: 'Agro-Industrial Processing',
    website: 'https://agrinusaindustri.vercel.app/',
    image:
      'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Indonesian agro-industrial agricultural processing and supply chain operations',
    description:
      'An agro-industrial manufacturing entity within the Hansai group focused on advancing Indonesia’s agro-industry through responsible sourcing, downstream agricultural processing, and standardized coconut-based food ingredients, agricultural sweeteners, and bio-energy briquettes for domestic and global B2B markets.',
    capabilities: [
      'Downstream Agro-Industrial Processing',
      'Coconut-Based Food Ingredients',
      'Agricultural Sweeteners & Bio-Energy Briquettes',
      'Industrial Food-Grade Consistency & Origin Integrity'
    ]
  }
];

/**
 * Corporate Presence Tiers (No invented branch offices or physical addresses)
 */
export const PRESENCE_TIERS = [
  {
    id: 'jakarta-hq',
    badge: 'Headquarters',
    title: 'Jakarta — Corporate Headquarters',
    regionLabel: 'Jakarta, Indonesia',
    summary:
      'Central holding office overseeing group corporate governance, capital allocation, strategic planning, risk oversight, and executive alignment across all operating companies.',
    focus: ['Holding Governance', 'Capital & Portfolio Strategy', 'Institutional Relations']
  },
  {
    id: 'indonesia-national',
    badge: 'National Footprint',
    title: 'Indonesia — National Business Operations',
    regionLabel: 'Indonesian Archipelago',
    summary:
      'Coordinated operating activities across key Indonesian economic corridors spanning logistics coordination, renewable energy deployment, civil infrastructure delivery, and agricultural origin sourcing.',
    focus: ['Infrastructure & Civil Works', 'Energy Systems Deployment', 'Domestic Logistics & Agro-Sourcing']
  },
  {
    id: 'international-markets',
    badge: 'Global Reach',
    title: 'International Markets — Business Partnerships',
    regionLabel: 'Asia-Pacific, Middle East & Global Trade Corridors',
    summary:
      'Cross-border commercial partnerships linking Indonesian industrial capacity with international buyers, freight networks, energy technology suppliers, and B2B commodity importers.',
    focus: ['Cross-Border Freight Routes', 'Export-Import Trade Facilitation', 'Global B2B Industrial Supply']
  }
];

/**
 * Corporate Governance Pillars
 */
export const GOVERNANCE_PILLARS = [
  {
    code: '01',
    title: 'Corporate Governance',
    description:
      'Clear holding-to-subsidiary accountability, board-level oversight, and transparent decision-making aligned with Indonesian corporate standards.'
  },
  {
    code: '02',
    title: 'Financial Responsibility',
    description:
      'Prudent balance-sheet management, disciplined capital allocation, and rigorous financial reporting across every operating business.'
  },
  {
    code: '03',
    title: 'Business Risk Management',
    description:
      'Proactive identification and mitigation of operational, supply chain, regulatory, and market exposure across diversified sectors.'
  },
  {
    code: '04',
    title: 'Operational Excellence',
    description:
      'Standardized execution frameworks, quality assurance benchmarks, and continuous capability improvement across subsidiaries.'
  },
  {
    code: '05',
    title: 'Ethical Business Practices',
    description:
      'Zero tolerance for non-compliance, anchored in fair commercial dealings, anti-corruption discipline, and stakeholder trust.'
  },
  {
    code: '06',
    title: 'Strategic Management',
    description:
      'Long-horizon portfolio planning that harnesses cross-sector synergies between logistics, energy, construction, trade, and agro-industry.'
  }
];

/**
 * Sustainability Commitments
 */
export const SUSTAINABILITY_PILLARS = [
  {
    title: 'Renewable Energy Development',
    division: 'Energy & Infrastructure',
    description:
      'Expanding solar power generation, electrical grid readiness, and battery energy storage solutions that lower industrial carbon intensity.'
  },
  {
    title: 'Sustainable Infrastructure',
    division: 'Construction & Infrastructure',
    description:
      'Engineering durable civil structures, precast concrete systems, and transport corridors designed for long-term resilience and efficiency.'
  },
  {
    title: 'Responsible Industrial Operations',
    division: 'Agribusiness & Industry',
    description:
      'Advancing downstream agricultural value creation with traceable origin relationships, food-grade discipline, and bio-energy utilization.'
  },
  {
    title: 'Efficient Logistics',
    division: 'Freight & Trade',
    description:
      'Optimizing sea, air, and land cargo coordination and export-import documentation to reduce bottlenecks and supply chain waste.'
  },
  {
    title: 'Long-Term Economic Development',
    division: 'Group Mandate',
    description:
      'Strengthening domestic industrial capabilities, local supplier participation, and Indonesia’s competitiveness in global markets.'
  }
];

/**
 * News & Insights Editorial Feed
 * ----------------------------------------------------------------------------
 * NOTE FOR CONTENT EDITORS:
 * Do NOT add unverified announcements here. To publish an official release,
 * add an entry to `INSIGHTS_POSTS` using one of the five categories:
 *   'Group Announcements' | 'Business Developments' | 'Industry Insights' |
 *   'Corporate Partnerships' | 'Project Updates'
 * ----------------------------------------------------------------------------
 */
export const INSIGHTS_CATEGORIES = [
  'All',
  'Industry Insights',
  'Group Announcements',
  'Business Developments',
  'Corporate Partnerships',
  'Project Updates'
];

export const INSIGHTS_POSTS = [
  {
    id: 'insight-industrial-integration',
    category: 'Industry Insights',
    tag: 'Sector Perspective',
    readTime: '4 min read',
    title: 'Integrating Logistics, Trade, and Downstream Industry in Indonesia',
    summary:
      'How coordinated freight forwarding, export compliance, and domestic agro-industrial processing strengthen Indonesia’s position in global B2B supply chains.',
    content: [
      'Indonesia’s archipelagic geography places unique demands on industrial competitiveness. Connecting domestic production centers with international buyers requires seamless alignment across physical freight forwarding, export-import documentation, and standardized processing.',
      'Within the Hansai Corp group architecture, logistics coordination, cross-border trade facilitation, and downstream agro-industrial operations operate as complementary pillars—reducing friction between Indonesian origin producers and global commercial markets.',
      'As global importers increasingly prioritize traceability, regulatory compliance, and consistent industrial specifications, integrated holding groups are positioned to deliver reliable multi-stage execution.'
    ]
  },
  {
    id: 'insight-energy-infrastructure',
    category: 'Industry Insights',
    tag: 'Energy & Civil Infrastructure',
    readTime: '4 min read',
    title: 'Commercial Solar, Energy Storage, and Resilient Industrial Power',
    summary:
      'Examining the role of solar photovoltaic systems, electrical infrastructure, and battery energy storage in supporting industrial expansion.',
    content: [
      'Industrial facilities and commercial developments across Indonesia face dual imperatives: securing uninterrupted power reliability while transitioning toward lower-emission energy mixes.',
      'Combining utility and commercial solar installations with Battery Energy Storage Systems (BESS) and modernized electrical infrastructure enables operators to stabilize loads, optimize energy costs, and meet long-term sustainability benchmarks.',
      'Aligned engineering, procurement, and civil construction capabilities remain essential to executing power infrastructure safely and on schedule.'
    ]
  },
  {
    id: 'insight-infrastructure-connectivity',
    category: 'Industry Insights',
    tag: 'Infrastructure Development',
    readTime: '3 min read',
    title: 'Precast Engineering and Civil Construction for National Connectivity',
    summary:
      'Why standardized precast concrete and disciplined civil engineering accelerate Indonesia’s toll road and industrial corridor development.',
    content: [
      'Modern transport networks—including toll roads, industrial access corridors, and structural civil works—form the backbone of national economic productivity.',
      'Factory-controlled precast concrete components paired with rigorous civil engineering project management improve structural consistency, shorten on-site assembly timelines, and support higher quality assurance across large-scale infrastructure works.'
    ]
  }
];

export const CAREERS_PATHWAYS = [
  {
    title: 'Holding & Corporate Management',
    scope: 'Jakarta Headquarters',
    description:
      'Corporate finance, governance, legal compliance, strategic planning, and portfolio oversight.'
  },
  {
    title: 'Logistics & International Trade',
    scope: 'Hansai Freight & Global Expor Indonesia',
    description:
      'Freight operations, customs documentation, global trade coordination, and B2B account management.'
  },
  {
    title: 'Engineering, Energy & Construction',
    scope: 'Emerald Energies & Wijaya Construction',
    description:
      'Electrical and solar engineering, civil engineering, precast operations, and infrastructure project management.'
  },
  {
    title: 'Agro-Industrial Operations',
    scope: 'Agrinusa Industries',
    description:
      'Industrial processing, quality assurance, agricultural sourcing, and B2B supply coordination.'
  }
];
