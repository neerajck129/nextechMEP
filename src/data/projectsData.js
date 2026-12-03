// ============================================================
// PROJECTS DATA — add a new project by adding an object here
// (and dropping its images into src/assets/projects or public/assets/projects).
// Projects page + Project Details page both render entirely from this array.
// ============================================================

export const projects = [
  {
    id: 1,
    slug: "maroon-heights",
    number: "01",
    title: "MAROON HEIGHTS",
    location: "KOCHI, KERALA",
    category: "RESIDENTIAL",
    year: "2026",
    area: "250,000 SQ.FT",
    image: "/assets/projects/maroon-heights.webp",
    gallery: [
      "/assets/projects/maroon-heights-01.webp",
      "/assets/projects/maroon-heights-02.webp",
      "/assets/projects/maroon-heights-03.webp",
    ],
    description:
      "Integrated MEP design and coordination for a large-scale residential development comprising twin towers, a podium clubhouse and landscaped amenity decks. Our scope spanned central air-conditioning, power infrastructure, water management and life-safety systems across every tower.",
    services: ["HVAC", "Electrical", "Plumbing", "Fire Fighting", "ELV"],
    client: "Maroon Developers Pvt. Ltd.",
    architect: "Studio Aranya",
    status: "Completed",
  },
  {
    id: 2,
    slug: "harbour-view-corporate-park",
    number: "02",
    title: "HARBOUR VIEW CORPORATE PARK",
    location: "KOCHI, KERALA",
    category: "COMMERCIAL",
    year: "2025",
    area: "480,000 SQ.FT",
    image: "/assets/projects/harbour-view.webp",
    gallery: [
      "/assets/projects/harbour-view-01.webp",
      "/assets/projects/harbour-view-02.webp",
      "/assets/projects/harbour-view-03.webp",
    ],
    description:
      "A grade-A commercial campus with three interconnected office towers. NEXTECH delivered energy-optimised HVAC, redundant power distribution and a fully integrated building management system for tenant comfort and operational efficiency.",
    services: ["HVAC", "Electrical", "ELV", "Fire Fighting"],
    client: "Harbour View Estates",
    architect: "Line & Form Architects",
    status: "Completed",
  },
  {
    id: 3,
    slug: "verdant-industrial-hub",
    number: "03",
    title: "VERDANT INDUSTRIAL HUB",
    location: "PALAKKAD, KERALA",
    category: "INDUSTRIAL",
    year: "2025",
    area: "620,000 SQ.FT",
    image: "/assets/projects/verdant-industrial.webp",
    gallery: [
      "/assets/projects/verdant-industrial-01.webp",
      "/assets/projects/verdant-industrial-02.webp",
      "/assets/projects/verdant-industrial-03.webp",
    ],
    description:
      "Process-driven MEP engineering for a multi-unit manufacturing facility, including heavy electrical infrastructure, compressed air systems, effluent treatment and industrial fire suppression.",
    services: ["Electrical", "Plumbing", "Fire Fighting", "Sustainability"],
    client: "Verdant Industries Ltd.",
    architect: "Modul Architecture",
    status: "Completed",
  },
  {
    id: 4,
    slug: "azure-bay-residences",
    number: "04",
    title: "AZURE BAY RESIDENCES",
    location: "KOZHIKODE, KERALA",
    category: "RESIDENTIAL",
    year: "2024",
    area: "180,000 SQ.FT",
    image: "/assets/projects/azure-bay.webp",
    gallery: [
      "/assets/projects/azure-bay-01.webp",
      "/assets/projects/azure-bay-02.webp",
      "/assets/projects/azure-bay-03.webp",
    ],
    description:
      "A boutique waterfront residential project where discreet MEP integration was critical to preserving unobstructed sea views, achieved through concealed services and coordinated ceiling design.",
    services: ["HVAC", "Electrical", "Plumbing", "ELV"],
    client: "Azure Bay Developers",
    architect: "Coast Studio",
    status: "Completed",
  },
  {
    id: 5,
    slug: "meridian-hospitality-suites",
    number: "05",
    title: "MERIDIAN HOSPITALITY SUITES",
    location: "MUNNAR, KERALA",
    category: "HOSPITALITY",
    year: "2024",
    area: "95,000 SQ.FT",
    image: "/assets/projects/meridian.webp",
    gallery: [
      "/assets/projects/meridian-01.webp",
      "/assets/projects/meridian-02.webp",
      "/assets/projects/meridian-03.webp",
    ],
    description:
      "A hillside luxury resort requiring bespoke climate control per villa, guest-centric acoustic detailing and a resilient water and power backbone for a remote terrain.",
    services: ["HVAC", "Electrical", "Plumbing", "Fire Fighting"],
    client: "Meridian Hospitality Group",
    architect: "Highline Design Co.",
    status: "Completed",
  },
  {
    id: 6,
    slug: "lumen-healthcare-campus",
    number: "06",
    title: "LUMEN HEALTHCARE CAMPUS",
    location: "THRISSUR, KERALA",
    category: "HEALTHCARE",
    year: "2023",
    area: "310,000 SQ.FT",
    image: "/assets/projects/lumen-healthcare.webp",
    gallery: [
      "/assets/projects/lumen-healthcare-01.webp",
      "/assets/projects/lumen-healthcare-02.webp",
      "/assets/projects/lumen-healthcare-03.webp",
    ],
    description:
      "Mission-critical MEP systems for a multi-specialty hospital, including medical gas piping, isolated power for critical care, HEPA-filtered air handling and N+1 redundant infrastructure.",
    services: ["HVAC", "Electrical", "Plumbing", "Fire Fighting", "ELV"],
    client: "Lumen Health Trust",
    architect: "Meridian Health Architects",
    status: "Completed",
  },
];

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug);

export const getNextProject = (slug) => {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return projects[0];
  return projects[(index + 1) % projects.length];
};

export const projectCategories = [
  "ALL",
  ...Array.from(new Set(projects.map((project) => project.category))),
];

export default projects;
