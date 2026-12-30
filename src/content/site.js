// Facts used across the site. Change them here and every page updates.
// Source: the foundation's profile presentation and details shared in December 2026.

export const ORG_NAME = "Jagdamb Social Foundation";

export const contact = {
  phone: "+91 95118 13559",
  phoneHref: "tel:+919511813559",
  email: "jagdambsocialfoundation1@gmail.com",
  address: "Lifespace Swast, Baramati",
  locality: "Baramati",
  region: "Maharashtra",
};

// Who made the website, shown at the end of the footer.
export const developer = "Makardhwaj, Agnyte Digital";

export const mapQuery = encodeURIComponent(contact.address);
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

export const impactStats = [
  { value: 25, label: "Schools transformed", area: "Education" },
  { value: 50000, label: "Saplings planted", area: "Environment" },
  { value: 5, label: "Water bodies rejuvenated", area: "Water conservation" },
  { value: 100, label: "Self-Help Groups supported", area: "Women empowerment" },
  { value: 10000, label: "People reached through healthcare", area: "Healthcare" },
  { value: 2500, label: "People skill-trained", area: "Livelihoods" },
];

export const livesSupported = {
  value: 20000,
  label: "Lives supported through community and humanitarian initiatives",
};

export const areas = [
  {
    id: "education",
    title: "Education",
    marathi: "शिक्षण",
    tagline: "Transforming schools, shaping futures",
    description:
      "School transformation, infrastructure development and better learning environments.",
  },
  {
    id: "environment",
    title: "Environment",
    marathi: "पर्यावरण",
    tagline: "Restoring nature, sustaining life",
    description:
      "Plantation drives, lake rejuvenation and environmental conservation.",
  },
  {
    id: "women-empowerment",
    title: "Women Empowerment",
    marathi: "महिला सक्षमीकरण",
    tagline: "Building stronger communities",
    description:
      "Formation and strengthening of Self-Help Groups, livelihood opportunities and financial independence.",
  },
  {
    id: "skill-development",
    title: "Skill Development",
    marathi: "कौशल्य विकास",
    tagline: "Enabling skills, creating opportunities",
    description:
      "Vocational training, employability and entrepreneurship development.",
  },
  {
    id: "healthcare",
    title: "Healthcare",
    marathi: "आरोग्य",
    tagline: "Healthcare for all",
    description:
      "Cancer screening, ambulance support and healthcare equipment donations.",
  },
  {
    id: "humanitarian-relief",
    title: "Humanitarian Relief",
    marathi: "मदतकार्य",
    tagline: "Standing together in times of need",
    description:
      "COVID-19 relief, emergency assistance and community welfare initiatives.",
  },
];

export const formatNumber = (value) => value.toLocaleString("en-IN");
