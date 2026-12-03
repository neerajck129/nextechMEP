// ============================================================
// SERVICES DATA — add, remove or edit services here.
// The Services component renders directly from this array —
// nothing is hardcoded in the component.
// ============================================================

export const services = [
  {
    id: "hvac",
    number: "01",
    title: "HVAC SYSTEMS",
    shortTitle: "HVAC",
    description:
      "High-performance heating, ventilation and air-conditioning systems designed for comfort, efficiency and reliability across every building typology.",
    image: "/assets/services/hvac.webp",
    slug: "hvac-systems",
    capabilities: [
      "Load calculation & system sizing",
      "VRF, chiller & AHU design",
      "Ductwork & ventilation layout",
      "Energy modelling & optimisation",
    ],
  },
  {
    id: "electrical",
    number: "02",
    title: "ELECTRICAL SYSTEMS",
    shortTitle: "Electrical",
    description:
      "Integrated electrical systems engineered for safety, efficiency and reliable building performance, from substation to socket.",
    image: "/assets/services/electrical.webp",
    slug: "electrical-systems",
    capabilities: [
      "Power distribution design",
      "Lighting & lighting control",
      "Backup power & solar integration",
      "Load management & metering",
    ],
  },
  {
    id: "plumbing",
    number: "03",
    title: "PLUMBING & SANITARY",
    shortTitle: "Plumbing",
    description:
      "Efficient water supply, drainage and sanitary systems coordinated seamlessly with the complete building design.",
    image: "/assets/services/plumbing.webp",
    slug: "plumbing-sanitary",
    capabilities: [
      "Water supply & pumping systems",
      "Drainage & sewage treatment",
      "Rainwater harvesting",
      "Sanitary fixture coordination",
    ],
  },
  {
    id: "fire-fighting",
    number: "04",
    title: "FIRE FIGHTING & SAFETY",
    shortTitle: "Fire Safety",
    description:
      "Life-safety systems engineered to code, covering detection, suppression and evacuation across every floor.",
    image: "/assets/services/fire.webp",
    slug: "fire-fighting-safety",
    capabilities: [
      "Fire hydrant & sprinkler design",
      "Detection & alarm systems",
      "Smoke management",
      "NBC & NFPA compliance",
    ],
  },
  {
    id: "elv",
    number: "05",
    title: "ELV & AUTOMATION",
    shortTitle: "ELV",
    description:
      "Extra-low-voltage and smart building systems that bring intelligence, security and connectivity to every space.",
    image: "/assets/services/elv.webp",
    slug: "elv-automation",
    capabilities: [
      "CCTV & access control",
      "Building management systems",
      "Structured cabling & networks",
      "Home & building automation",
    ],
  },
  {
    id: "sustainability",
    number: "06",
    title: "SUSTAINABILITY & MEP AUDITS",
    shortTitle: "Sustainability",
    description:
      "Independent audits and green-building consulting to improve performance and reduce lifecycle environmental impact.",
    image: "/assets/services/sustainability.webp",
    slug: "sustainability-mep-audits",
    capabilities: [
      "Energy & water audits",
      "LEED / IGBC / GRIHA consulting",
      "Retro-commissioning",
      "Carbon footprint assessment",
    ],
  },
];

export default services;
