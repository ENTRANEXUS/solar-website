import { Product, ServiceItem, Project, Testimonial, PricingPlan, FaqItem } from '../types';

export const COMPANY_INFO = {
  name: 'Solara Energy',
  legalName: 'Solara Energy Technologies Inc.',
  tagline: 'Intelligent Solar Power for Sustainable Generations',
  phone: '(800) 589-SOLAR',
  emergencyLine: '(800) 589-7652',
  email: 'hello@solaraenergy.com',
  quoteEmail: 'quotes@solaraenergy.com',
  address: '450 Green Horizon Boulevard, Suite 300, Irvine, CA 92618',
  hours: 'Mon - Sat: 7:00 AM - 8:00 PM | 24/7 Monitoring & Support',
  foundedYear: '2011',
  licenseNo: 'CSLB #984210 (Class C-10 & C-46)',
  bbbRating: 'A+ Accredited',
  nabcepCertified: true,
  warrantyYears: 25,
};

export const COMPANY_STATS = [
  { value: '45,000+', unit: 'MWh', label: 'Clean Power Generated' },
  { value: '14,800+', unit: 'Roofs', label: 'Homes & Businesses Powered' },
  { value: '99.4%', unit: 'Uptime', label: 'Grid Performance Index' },
  { value: '$52M+', unit: 'Saved', label: 'Customer Utility Bill Savings' },
  { value: '25 Yrs', unit: 'Warranty', label: 'Linear Performance Guarantee' },
];

export const PRODUCTS_DATA: Product[] = [
  {
    id: 'solara-ultra-440',
    name: 'Solara Helios-X 440W All-Black',
    category: 'panels',
    tagline: 'Ultra-High Efficiency N-Type TOPCon Photovoltaic Module',
    efficiency: '22.8%',
    powerOutput: '440 Watts',
    warranty: '25-Year 92% Output Guarantee',
    description: 'Engineered with anti-reflective nanotech glass and bifacial N-type cells for unmatched morning and evening low-light energy capture.',
    features: [
      'N-Type TOPCon Cell Architecture with zero LID degradation',
      'Architectural pure-black matte stealth aesthetic',
      'Withstands 5400 Pa heavy snow & 150 mph category 4 winds',
      'Integrated bypass diodes for partial shading resistance',
      'IP68 weatherproof junction box & MC4 connectors'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=900&q=80',
    badge: 'Best Seller 2026',
    specs: {
      'Cell Type': 'N-Type TOPCon Monocrystalline (108 Cells)',
      'Dimensions': '1722 × 1134 × 30 mm',
      'Weight': '21.5 kg',
      'Temp Coefficient (Pmax)': '-0.30%/°C',
      'Max System Voltage': '1500V DC',
      'Fire Safety Rating': 'Class A UL 61730'
    }
  },
  {
    id: 'solara-bifacial-580',
    name: 'Solara Titan Commercial 580W Bifacial',
    category: 'panels',
    tagline: 'High-Yield Double-Sided Power for Large Commercial & Ground Mounts',
    efficiency: '23.2%',
    powerOutput: '580 Watts (+25% Rear Gain)',
    warranty: '30-Year Linear Yield Warranty',
    description: 'Dual-glass bifacial design capturing reflected ambient light from rooftop membrane or ground albedo, delivering up to 720W equivalent peak output.',
    features: [
      'Dual-glass 2.0mm tempered crystal structure',
      'Up to 30% additional backside energy generation',
      'Zero micro-crack susceptibility under thermal cycling',
      'Optimized for large commercial flat-roof and solar carports',
      'Low degradation rate (<0.4% per year after year 1)'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?auto=format&fit=crop&w=900&q=80',
    badge: 'Commercial Grade',
    specs: {
      'Cell Type': 'Half-Cut N-Type Monocrystalline (144 Cells)',
      'Dimensions': '2278 × 1134 × 35 mm',
      'Weight': '28.2 kg',
      'Bifaciality': '80% ± 5%',
      'Hail Resistance': '35 mm ice ball @ 27.2 m/s'
    }
  },
  {
    id: 'solara-powercell-15',
    name: 'Solara PowerVault LFP 15.4kWh',
    category: 'storage',
    tagline: 'Next-Gen Lithium Iron Phosphate (LiFePO4) Home Energy Battery',
    capacity: '15.4 kWh (Modular to 61.6 kWh)',
    powerOutput: '7.6 kW Continuous / 11.4 kW Peak',
    warranty: '15-Year / 8,000 Cycles Warranty',
    description: 'Safe, non-toxic cobalt-free battery chemistry with seamless <10ms whole-home blackout transfer switch and AI time-of-use cost arbitrage.',
    features: [
      'Cobalt-free LiFePO4 chemistry with zero thermal runaway risk',
      'Microsecond grid-outage automatic failover switch',
      'Stackable modular design: easily connect up to 4 units',
      'AI Smart Peak-Rate Shaving: charges at lowest cost, discharges at peak rates',
      'Integrated active liquid thermal management'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1558441719-8b449c64f0ec?auto=format&fit=crop&w=900&q=80',
    badge: 'Backup Essential',
    specs: {
      'Usable Energy': '14.8 kWh per unit',
      'Round-Trip Efficiency': '96.2%',
      'Nominal Voltage': '51.2V DC (High Voltage Option Available)',
      'Dimensions': '1080 × 650 × 210 mm',
      'Operating Temp': '-20°C to 55°C (-4°F to 131°F)',
      'Certifications': 'UL 9540, UL 9540A, IEEE 1547'
    }
  },
  {
    id: 'solara-hybrid-inverter',
    name: 'Solara Quantum-Sync 10kW Hybrid Inverter',
    category: 'inverters',
    tagline: 'High-Speed Smart Solar + Storage Energy Gateway',
    efficiency: '99.0% CEC Weighted',
    powerOutput: '10,000W AC Output',
    warranty: '15-Year Standard (Extendable to 25)',
    description: 'All-in-one bi-directional inverter combining 4 high-speed MPPT trackers, rapid shutdown controller, and 4G LTE/WiFi cloud gateway.',
    features: [
      '4 Independent MPPT Trackers for complex, multi-angle roof facets',
      'Built-in Rapid Shutdown & Arc Fault Circuit Interrupter (AFCI)',
      'Smart generator & EV charger auto-synchronization',
      'Ultra-silent passive heatsink cooling (<25dB)',
      'Sub-second telemetry cloud reporting with Solara IQ App'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=900&q=80',
    badge: 'Ultra Efficient',
    specs: {
      'Max Input DC Power': '15,000 Watts',
      'MPPT Voltage Range': '90V - 550V DC',
      'Max Efficiency': '99.2%',
      'Communication': 'Ethernet, WiFi, Bluetooth, Cellular LTE',
      'Enclosure': 'NEMA 4X / IP66 Outdoor Rated'
    }
  },
  {
    id: 'solara-ev-charge-pro',
    name: 'Solara EV Solar-Sync 48A Station',
    category: 'ev-smart',
    tagline: 'Level 2 Smart EV Charging Powered 100% By Pure Solar Rays',
    capacity: '11.5 kW / 48 Amp High-Speed',
    powerOutput: 'Up to 44 miles of range per hour',
    warranty: '5-Year Replacement Warranty',
    description: 'Charges your electric vehicle strictly using excess solar production or automatically timed during off-peak ultra-low energy utility tariffs.',
    features: [
      'Solar-Only Charging Mode: Zero fossil fuel grid electricity used',
      'Dynamic load management prevents panel overload',
      'Universal J1772 & NACS (Tesla native) connector options',
      'Rugged all-weather 25-foot heavy-duty cable',
      'Scheduled charging and RFID tap-to-authorize access'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=80',
    badge: 'Smart Mobility',
    specs: {
      'Max Current': '48A (Requires 60A breaker)',
      'Input Voltage': '208V / 240V Single Phase AC',
      'Connector': 'NACS (Tesla) or SAE J1772',
      'Cable Length': '25 ft (7.6 m)',
      'Connectivity': 'WiFi 2.4GHz + OCPP 1.6J compliant'
    }
  },
  {
    id: 'solara-microinverter-iq',
    name: 'Solara MicroVolt-M9 Dual Inverter',
    category: 'inverters',
    tagline: 'Panel-Level Modular Microinverter with Built-In Rapid Shutdown',
    efficiency: '97.5%',
    powerOutput: '900W Dual DC Input',
    warranty: '25-Year Standard Warranty',
    description: 'Individual panel MPPT optimization eliminating production loss from tree shading, chimneys, or dirt buildup across adjacent panels.',
    features: [
      'Individual module monitoring and independent optimization',
      'Low DC voltage on roof for superior firefighter safety',
      'Plug-and-play drop cable connection for swift installation',
      'Surge protected up to 6kV for lightning resilience'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=80',
    badge: 'Max Reliability',
    specs: {
      'Peak Output Power': '900 VA',
      'Operating Voltage': '240V AC',
      'Warranty': '25 Years',
      'Waterproof': 'IP67 Submersible Rated'
    }
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'residential-solar',
    type: 'residential',
    title: 'Residential Rooftop Solar Installations',
    shortDesc: 'Custom-designed turnkey solar systems for single-family homes, townhouses, and private estates.',
    fullDesc: 'From drone 3D roof mapping and HOA engineering permits to Tier-1 panel installation and utility interconnection, Solara handles 100% of the process with zero stress and guaranteed energy yield.',
    icon: 'Home',
    features: [
      'Comprehensive 3D drone roof analysis & shade simulation',
      'Full HOA approval, structural engineering stamps & city permits',
      'Zero-down financing, low fixed-rate solar loans & lease options',
      'Tier-1 all-black aesthetic matching modern architectural designs',
      '25-Year Triple-Guard Warranty (Equipment, Labor & Roof Penetration)'
    ],
    highlight: 'Average Home Savings: $1,800 - $3,600 / Year',
    stats: { label: 'Average Payback', value: '4.8 - 6.2 Years' },
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'commercial-solar',
    type: 'commercial',
    title: 'Commercial & Industrial Solar Solutions',
    shortDesc: 'Megawatt-scale rooftop arrays, solar carports, and microgrids for enterprises, warehouses, and campuses.',
    fullDesc: 'Dramatically reduce operational overhead, protect your balance sheet against fluctuating commercial utility rates, and meet corporate ESG sustainability mandates with engineered commercial photovoltaic infrastructure.',
    icon: 'Building2',
    features: [
      'Solar Power Purchase Agreements (PPA) with zero capital expenditure',
      'Commercial Solar Carports with integrated EV fleet charging hubs',
      'Peak-demand shaving with commercial battery storage units',
      'Accelerated MACRS 100% bonus depreciation & 30-50% Investment Tax Credits',
      'Dedicated engineering team with full SCADA grid integration'
    ],
    highlight: 'IRR on Commercial Systems: 18% - 28% Annually',
    stats: { label: 'CO2 Reduction', value: 'Up to 900+ Tons/yr' },
    imageUrl: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'industrial-microgrid',
    type: 'commercial',
    title: 'Industrial & Utility-Scale Microgrids',
    shortDesc: 'Heavy-industry high-voltage solar arrays, agrivoltaics, and multi-megawatt battery storage banks.',
    fullDesc: 'Custom-engineered photovoltaic infrastructure for manufacturing plants, cold storage facilities, agricultural vineyards, and industrial logistics centers with high baseline electrical demand.',
    icon: 'Zap',
    features: [
      'Medium & High-Voltage (13.8kV - 34.5kV) transformer substation integration',
      'Agrivoltaic dual-land use for agricultural crops and solar generation',
      'Automated peak-shaving demand management & grid ancillary services',
      'Custom SCADA telemetry, automated failover & 24/7 on-site emergency SLA',
      'Turnkey Environmental Impact Assessments (EIA) and FERC compliance'
    ],
    highlight: 'Demand Charge Reduction: up to 60%',
    stats: { label: 'System Capacity', value: '500kW - 10MW+' },
    imageUrl: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'solar-storage-backup',
    type: 'residential',
    title: 'Whole-Home Battery Storage & Backup',
    shortDesc: 'Keep your lights, refrigerators, medical equipment, and HVAC running during grid blackouts.',
    fullDesc: 'Store surplus solar power generated during sunny daylight hours and discharge it smoothly when peak electricity rates double in the evening or when severe storms knock down grid power lines.',
    icon: 'BatteryCharging',
    features: [
      'Instant sub-second backup during wildfires, storms, or grid brownouts',
      'Time-of-Use rate automation: save up to $120/month extra on peak tariffs',
      'Safe Lithium Iron Phosphate (LFP) with zero degradation toxic gases',
      'Off-grid capability for remote properties and rural homesteads',
      'Real-time mobile power status & customizable emergency reserves'
    ],
    highlight: '100% Energy Independence Day & Night',
    stats: { label: 'Switchover Time', value: '< 10 Milliseconds' },
    imageUrl: 'https://images.unsplash.com/photo-1558441719-8b449c64f0ec?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'solar-maintenance',
    type: 'maintenance',
    title: 'Proactive Monitoring, Cleaning & Maintenance',
    shortDesc: '24/7 telemetry monitoring, drone thermal inspections, and professional panel washing.',
    fullDesc: 'Dust, pollen, bird droppings, and microscopic cell hotspots can decrease panel yield by up to 25%. Our certified technicians keep your solar assets running at peak maximum efficiency year-round.',
    icon: 'Wrench',
    features: [
      '24/7 AI-driven satellite performance monitoring & alerting',
      'De-ionized water robotic cleaning with zero scratching',
      'FLIR thermal infrared drone scans to detect cell hotspots early',
      'Inverter firmware tuning & electrical torque safety audits',
      'Critter guard installation (pigeon & rodent wire mesh barriers)'
    ],
    highlight: 'Boost System Efficiency by up to 20%',
    stats: { label: 'System Uptime', value: '99.8% Guaranteed' },
    imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=900&q=80'
  }
];

export const BENEFITS_LIST = [
  {
    id: 'benefit-bills',
    icon: 'DollarSign',
    title: 'Slash Utility Bills by up to 85%',
    description: 'Generate your own clean electricity on site and watch your monthly utility bill drop to near zero with net metering credits.',
    stat: '85% Off',
    statLabel: 'Average Monthly Bill Reduction'
  },
  {
    id: 'benefit-tax',
    icon: 'BadgePercent',
    title: '30% Federal Clean Energy Tax Credit',
    description: 'Take advantage of the Inflation Reduction Act Section 25D/48 tax credit to deduct 30% of your total solar and battery investment.',
    stat: '30%',
    statLabel: 'Direct Federal Tax Credit'
  },
  {
    id: 'benefit-property',
    icon: 'TrendingUp',
    title: 'Boost Property Value by +4.1%',
    description: 'Studies from Zillow and Berkeley Lab prove solar-equipped homes sell 20% faster and command an average 4.1% price premium with zero property tax penalty in most states.',
    stat: '+4.1%',
    statLabel: 'Average Home Resale Value Boost'
  },
  {
    id: 'benefit-blackout',
    icon: 'ShieldCheck',
    title: 'Complete Grid Blackout Resilience',
    description: 'Paired with our smart LFP battery systems, your home remains illuminated, heated, and fully powered even when the regional grid fails for days.',
    stat: '24/7',
    statLabel: 'Continuous Uninterrupted Power'
  },
  {
    id: 'benefit-carbon',
    icon: 'Leaf',
    title: 'Zero-Emission Eco-Footprint',
    description: 'A standard 10kW residential system offsets over 190 tons of carbon dioxide over 25 years — the equivalent of planting over 4,500 mature trees.',
    stat: '190 Tons',
    statLabel: 'Lifetime CO2 Offset per Home'
  },
  {
    id: 'benefit-warranty',
    icon: 'Award',
    title: '25-Year All-Inclusive Warranty',
    description: 'Enjoy complete peace of mind with our Triple-Protection warranty covering hardware, performance yield, inverter replacements, and roof watertightness.',
    stat: '25 Years',
    statLabel: 'Guaranteed Linear Output'
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'proj-1',
    title: 'The Modern Hillside Eco-Villa',
    category: 'residential',
    location: 'Newport Beach, California',
    systemSize: '16.8 kW DC',
    panelsCount: 38,
    batteryStorage: '30.8 kWh (2x Solara PowerVault)',
    annualProduction: '26,400 kWh / yr',
    annualSavings: '$5,820 / yr',
    co2Offset: '18.7 Metric Tons / yr',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    completionYear: '2025',
    clientFeedback: 'Our electric bill went from $640/month during peak summer air conditioning to a $14 grid connection fee. The all-black panels look gorgeous on our dark shingle roof.',
    clientName: 'Arthur & Evelyn Vance'
  },
  {
    id: 'proj-2',
    title: 'Apex Logistics Distribution Hub',
    category: 'commercial',
    location: 'Phoenix, Arizona',
    systemSize: '420 kW DC Rooftop Array',
    panelsCount: 750,
    batteryStorage: '250 kWh Commercial Energy Hub',
    annualProduction: '685,000 kWh / yr',
    annualSavings: '$94,500 / yr',
    co2Offset: '485 Metric Tons / yr',
    imageUrl: 'https://images.unsplash.com/photo-1545209567-73d820875c74?auto=format&fit=crop&w=900&q=80',
    completionYear: '2024',
    clientFeedback: 'Solara managed everything from utility grid interconnect to our commercial PPA. We saw an immediate 65% reduction in electricity costs on day one.',
    clientName: 'Marcus Sterling, VP of Operations'
  },
  {
    id: 'proj-3',
    title: 'Highland Ridge Solar Smart Residence',
    category: 'residential',
    location: 'Austin, Texas',
    systemSize: '11.4 kW DC',
    panelsCount: 26,
    batteryStorage: '15.4 kWh Backup System',
    annualProduction: '18,200 kWh / yr',
    annualSavings: '$3,150 / yr',
    co2Offset: '12.8 Metric Tons / yr',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80',
    completionYear: '2025',
    clientFeedback: 'When the winter storm hit Texas and caused neighborhood blackouts for 36 hours, our Solara battery kept our heat pumps and refrigerator running smoothly.',
    clientName: 'Elena Rostova'
  },
  {
    id: 'proj-4',
    title: 'Silver Oak Organic Vineyard Estate',
    category: 'agricultural',
    location: 'Napa Valley, California',
    systemSize: '145 kW Ground Mount & Agrivoltaics',
    panelsCount: 250,
    batteryStorage: '120 kWh Microgrid',
    annualProduction: '235,000 kWh / yr',
    annualSavings: '$41,200 / yr',
    co2Offset: '166 Metric Tons / yr',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
    completionYear: '2024',
    clientFeedback: 'The agrivoltaic setup provides light shade for our sensitive grape seedlings while completely powering our winery fermentation chillers and irrigation pumps.',
    clientName: 'Dominic Moreau, Head Vintner'
  },
  {
    id: 'proj-5',
    title: 'Metro Center Smart Solar Carport & EV Hub',
    category: 'commercial',
    location: 'Denver, Colorado',
    systemSize: '280 kW Dual Canopy Array',
    panelsCount: 520,
    batteryStorage: '180 kWh Smart Storage',
    annualProduction: '410,000 kWh / yr',
    annualSavings: '$62,000 / yr',
    co2Offset: '290 Metric Tons / yr',
    imageUrl: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=80',
    completionYear: '2025',
    clientFeedback: 'Provides shaded parking for 90 employee vehicles and 24 active Level 2 EV charging stations powered by pure solar energy.',
    clientName: 'Sarah Jenkins, Facilities Director'
  },
  {
    id: 'proj-6',
    title: 'Cascade Forest Off-Grid Sanctuary',
    category: 'residential',
    location: 'Bend, Oregon',
    systemSize: '13.2 kW DC Ground Array',
    panelsCount: 30,
    batteryStorage: '46.2 kWh (3x LFP Units)',
    annualProduction: '19,800 kWh / yr',
    annualSavings: '$3,800 / yr',
    co2Offset: '14.0 Metric Tons / yr',
    imageUrl: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=900&q=80',
    completionYear: '2024',
    clientFeedback: 'We are completely off the municipal electrical grid. We have had zero power interruptions in 18 months through rain, snow, and summer heat.',
    clientName: 'David & Rachel Thorne'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Dr. Gregory Chen',
    role: 'Homeowner & Surgeon',
    location: 'San Diego, CA',
    rating: 5,
    system: '14.2 kW Solar + 15.4 kWh Battery',
    savedMonthly: '$385/month',
    comment: 'From the initial 3D roof engineering scan to the final inspection, the Solara team was meticulous. My monthly utility bill went from over $420 down to $12. The app gives me real-time power analytics every second.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    date: 'February 2026',
    verified: true
  },
  {
    id: 'test-2',
    name: 'Samantha Ross',
    role: 'Managing Director, Horizon Media',
    location: 'Scottsdale, AZ',
    rating: 5,
    system: '85 kW Commercial Array',
    savedMonthly: '$2,400/month',
    comment: 'As a business owner, the 30% Federal tax credit and 100% bonus depreciation made this an absolute no-brainer financial investment. The ROI will be achieved in under 4 years.',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    date: 'January 2026',
    verified: true
  },
  {
    id: 'test-3',
    name: 'Robert & Clara Lindqvist',
    role: 'Architect & Interior Designer',
    location: 'Austin, TX',
    rating: 5,
    system: '10.8 kW All-Black Module System',
    savedMonthly: '$290/month',
    comment: 'Aesthetic was our #1 concern. We did not want ugly silver framed panels with exposed conduit ruining our architectural roofline. Solara used hidden mounting brackets and sleek all-black panels. It looks phenomenal.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    date: 'December 2025',
    verified: true
  },
  {
    id: 'test-4',
    name: 'Michael Henderson',
    role: 'Tech Executive & EV Enthusiast',
    location: 'Boulder, CO',
    rating: 5,
    system: '12.6 kW Solar + EV Solar-Sync Charger',
    savedMonthly: '$340/month',
    comment: 'I charge my two Teslas strictly on solar rays now. Zero gas station visits, zero grid power needed. When you calculate the fuel savings plus electric savings, we are saving over $5,000 every single year.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    date: 'January 2026',
    verified: true
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter-plan',
    name: 'Solar Essential',
    subtitle: 'Ideal for 1-2 bedroom homes & small utility bills',
    recommendedFor: 'Monthly electric bills of $90 - $160',
    systemSize: '6.2 kW DC System',
    basePrice: 15800,
    federalCreditAmount: 4740,
    netPrice: 11060,
    estimatedMonthlyLoan: 69,
    annualProduction: '9,800 kWh / Year',
    popular: false,
    tier: 'starter',
    features: [
      '14x Solara Helios-X 440W All-Black Panels',
      'Solara Quantum Hybrid Inverter (High-speed MPPT)',
      'Solara IQ Mobile App for Real-time Monitoring',
      'Turnkey City Permits, HOA & Utility Interconnection',
      '25-Year Equipment & 10-Year Labor Warranty',
      'Optional Add-on: 15.4 kWh Battery Storage'
    ]
  },
  {
    id: 'home-independence',
    name: 'Whole-Home Independence',
    subtitle: 'Our most popular turnkey setup with high capacity',
    recommendedFor: 'Monthly electric bills of $180 - $380',
    systemSize: '11.4 kW DC + 15.4 kWh Battery',
    basePrice: 28900,
    federalCreditAmount: 8670,
    netPrice: 20230,
    estimatedMonthlyLoan: 128,
    annualProduction: '17,900 kWh / Year',
    popular: true,
    tier: 'popular',
    features: [
      '26x Solara Helios-X 440W All-Black Panels',
      '1x Solara PowerVault LFP 15.4kWh Battery Storage',
      'Instant Sub-Second Blackout Transfer Switch',
      'Solara EV Smart Charger Ready Connection',
      '25-Year Triple-Guard Warranty (Hardware, Roof & Labor)',
      'Free 1st Year Annual Drone Thermal Inspection',
      'Guaranteed 85%+ Utility Bill Offset'
    ]
  },
  {
    id: 'commercial-microgrid',
    name: 'Commercial & Estate Grid',
    subtitle: 'Engineered for luxury estates, farms & commercial facilities',
    recommendedFor: 'Monthly electric bills of $500+ or multi-site',
    systemSize: '25.0+ kW Custom Engineering',
    basePrice: 58000,
    federalCreditAmount: 17400,
    netPrice: 40600,
    estimatedMonthlyLoan: 265,
    annualProduction: '42,000+ kWh / Year',
    popular: false,
    tier: 'commercial',
    features: [
      'Bifacial Commercial N-Type 580W Panels',
      'Modular Multi-Battery Storage Bank (30 - 100+ kWh)',
      'Level 2 Multi-Vehicle EV Fleet Charging Support',
      'Commercial PPA / $0 Down Capital Lease Available',
      '100% Accelerated MACRS Tax Depreciation Support',
      'Priority 24/7 Dedicated Account Engineer',
      'Quarterly Proactive Panel Wash & Maintenance'
    ]
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'cost-financing',
    question: 'How much can I realistically save on my electric bills with solar?',
    answer: 'Most homeowners save between 70% and 85% on their electricity bills. In areas with high utility rates or time-of-use tariffs, average net savings range from $1,800 to $4,500 annually. Over a 25-year system lifespan, cumulative savings routinely exceed $60,000 - $110,000.'
  },
  {
    id: 'faq-2',
    category: 'cost-financing',
    question: 'How does the 30% Federal Clean Energy Tax Credit work?',
    answer: 'Under the Federal Residential Clean Energy Credit (Section 25D of the Internal Revenue Code), you can deduct 30% of the total installation cost of your solar panels and battery storage directly from your federal tax liability. There is no maximum cap, and excess credits can roll over to subsequent tax years.'
  },
  {
    id: 'faq-3',
    category: 'cost-financing',
    question: 'Do you offer $0-down financing or solar loan options?',
    answer: 'Yes! Solara offers multiple flexible financing pathways including $0-down fixed-rate solar loans with terms from 5 to 25 years, low APR options, prepaid cash discounts, and commercial Power Purchase Agreements (PPAs) where your monthly solar loan payment is often substantially lower than your current electric bill.'
  },
  {
    id: 'faq-4',
    category: 'installation-roof',
    question: 'Will solar panel installation damage my roof or cause leaks?',
    answer: 'No. We use flashings with triple-seal waterproof engineering tested to withstand extreme weather. In fact, solar panels shield the roof shingles beneath them from harmful UV radiation and hail, extending your roof life. Solara provides an ironclad 25-year roof penetration watertightness warranty.'
  },
  {
    id: 'faq-5',
    category: 'installation-roof',
    question: 'How long does the entire solar installation process take?',
    answer: 'The physical on-roof installation is completed by our master electricians in just 1 to 2 days. The complete timeline from initial 3D design and HOA approval to city permits and utility Permission to Operate (PTO) typically takes 3 to 5 weeks, with Solara handling every single permit step.'
  },
  {
    id: 'faq-6',
    category: 'battery-storage',
    question: 'Do solar panels work during a power outage or blackout?',
    answer: 'Standard grid-tied solar systems automatically shut down during blackouts for utility line-worker safety. However, when paired with our Solara PowerVault LFP Battery storage, your system enters island mode within 10 milliseconds, keeping your home, lights, and appliances fully operational uninterrupted.'
  },
  {
    id: 'faq-7',
    category: 'battery-storage',
    question: 'What is the lifespan and safety of the Solara PowerVault battery?',
    answer: 'We use Lithium Iron Phosphate (LiFePO4) chemistry, which contains zero cobalt and has virtually zero thermal runaway risk. It is rated for over 8,000 continuous full charge-discharge cycles and backed by a comprehensive 15-year performance warranty.'
  },
  {
    id: 'faq-8',
    category: 'incentives-grid',
    question: 'What is Net Energy Metering (NEM) and how do I earn credits?',
    answer: 'Net Metering allows your electric meter to run backward when your solar panels produce more electricity during midday than your building consumes. That surplus energy is sent back to the electrical grid, and your utility issues kilowatt-hour credits that offset the electricity you draw at night.'
  }
];
