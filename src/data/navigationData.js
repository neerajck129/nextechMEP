// ============================================================
// NAVIGATION DATA — edit menu items, order and paths here.
// ============================================================

export const navigation = [
  { id: "about", label: "About", path: "/about" },
  { id: "services", label: "Services", path: "/services" },
  { id: "projects", label: "Projects", path: "/projects" },
  { id: "process", label: "Process", path: "/#process" },
  { id: "contact", label: "Contact", path: "/contact" },
];

export const footerNavigation = [
  {
    heading: "Sitemap",
    links: [
      { label: "About", path: "/about" },
      { label: "Services", path: "/services" },
      { label: "Projects", path: "/projects" },
      { label: "Contact", path: "/contact" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "HVAC Systems", path: "/services#hvac" },
      { label: "Electrical Systems", path: "/services#electrical" },
      { label: "Plumbing & Sanitary", path: "/services#plumbing" },
      { label: "Fire Fighting", path: "/services#fire-fighting" },
    ],
  },
];

export default navigation;
