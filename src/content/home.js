import { photos } from "./photos";

// Words and photos of the homepage, section by section.
// In headings, the words between *stars* are the highlighted ones.

export const slides = [
  {
    label: "जगदंब प्रतिष्ठान, बारामती",
    lang: "mr",
    title: "Seva that *strengthens communities* every day",
    text: "Inspired by the vision of Hon. MP Dr. Amol Kolhe, we work towards an educated, healthy, self-reliant and environmentally conscious society.",
    photo: photos.children,
    focus: "50% 30%",
    primary: ["See our projects", "/projects"],
    secondary: ["Our story", "/about"],
  },
  {
    label: "Education",
    title: "Transforming schools, *shaping futures* for children",
    text: "25+ schools transformed with improved infrastructure, sanitation facilities and more engaging learning spaces.",
    photo: photos.schoolMural,
    primary: ["Our education work", "/projects#education"],
    secondary: ["Partner through CSR", "/csr"],
  },
  {
    label: "Environment",
    title: "Restoring nature, *sustaining life* together",
    text: "50,000+ saplings planted and 5+ water bodies rejuvenated through environmental conservation work.",
    photo: photos.plantation,
    primary: ["Our environment work", "/projects#environment"],
    secondary: ["Join as a volunteer", "/volunteer"],
  },
  {
    label: "Healthcare",
    title: "Bringing care *closer to people* who need it",
    text: "10,000+ people reached through cancer screening, ambulance support and healthcare equipment donations.",
    photo: photos.ambulance,
    focus: "30% 60%",
    primary: ["Our healthcare work", "/projects#healthcare"],
    secondary: ["Contact us", "/contact"],
  },
];

export const highlights = [
  { value: 25, text: "schools transformed", href: "/projects#education" },
  { value: 50000, text: "saplings planted", href: "/projects#environment" },
  {
    value: 100,
    text: "Self-Help Groups supported",
    href: "/projects#women-empowerment",
  },
  {
    value: 10000,
    text: "people reached through healthcare",
    href: "/projects#healthcare",
  },
];

export const challenges = [
  {
    title: "Schools that need better spaces",
    text: "Worn buildings and inadequate sanitation can make learning harder. We work on school transformation, infrastructure and toilet facilities to create safer, more welcoming places to learn.",
    photo: photos.schoolBefore,
  },
  {
    title: "Water and green cover under pressure",
    text: "Healthy communities depend on water and nature. Through lake rejuvenation, plantation drives and conservation, we work to restore green cover and protect water resources.",
    photo: photos.lakeBefore,
  },
  {
    title: "Health, skills and livelihoods",
    text: "Limited access to healthcare and training can hold families back. We support cancer screening and ambulance services, strengthen women's Self-Help Groups and offer vocational skill development.",
    photo: photos.robotics,
  },
];

export const initiatives = [
  {
    theme: "orange",
    title: "School transformation",
    subtitle: "and sanitation",
    text: "We improve school infrastructure, classrooms and toilet facilities to create safe, welcoming learning environments for children.",
    photo: photos.toiletBlock,
    link: ["Explore our education work", "/projects#education"],
  },
  {
    theme: "red",
    title: "Community healthcare",
    subtitle: "and medical support",
    text: "Our healthcare initiatives include cancer screening, ambulance support and donations of medical equipment to bring care closer to people.",
    photo: photos.ambulance,
    link: ["Explore our healthcare work", "/projects#healthcare"],
  },
  {
    theme: "yellow",
    title: "Women empowerment",
    subtitle: "and skill development",
    text: "We help form and strengthen women's Self-Help Groups and support vocational training, employability and entrepreneurship.",
    photo: photos.trainingHall,
    link: ["Explore our livelihood work", "/projects#women-empowerment"],
  },
];

export const programs = [
  {
    title: "Education and school transformation",
    subtitle: "Transforming schools, shaping futures",
    text: "School transformation, infrastructure development, sanitation facilities and better learning environments for children.",
    photo: photos.schoolMural,
    href: "/projects#education",
  },
  {
    title: "Environment conservation",
    subtitle: "Restoring nature, sustaining life",
    text: "Tree plantation drives, lake rejuvenation and water conservation to restore green cover and protect natural resources.",
    photo: photos.plantation,
    href: "/projects#environment",
  },
  {
    title: "Healthcare",
    subtitle: "Healthcare for all",
    text: "Cancer screening, ambulance support and healthcare equipment donations that bring medical help closer to communities.",
    photo: photos.roadsideCare,
    href: "/projects#healthcare",
  },
  {
    title: "Women empowerment and skills",
    subtitle: "Building confidence and financial independence",
    text: "Forming and strengthening Self-Help Groups, with vocational training, livelihood opportunities and entrepreneurship development.",
    photo: photos.computerLab,
    href: "/projects#women-empowerment",
  },
  {
    title: "Humanitarian relief",
    subtitle: "Standing together in times of need",
    text: "COVID-19 relief, emergency assistance and community welfare initiatives for people who need support.",
    photo: photos.hearingAid,
    href: "/projects#humanitarian-relief",
  },
];

export const impact = [
  { value: 25, label: "Schools transformed" },
  { value: 50000, label: "Saplings planted" },
  {
    value: 20000,
    label: "Lives supported through community and humanitarian initiatives",
  },
];

// Two larger stories, each with its own page.
export const careAndRelief = [
  {
    title: "Health",
    text: "Hearing aids for about 1,200 people, 48 blood donation camps and free health camps.",
    link: ["See our health work", "/health"],
    photos: {
      main: photos.hearingCamp,
      circles: [photos.earCheck, photos.bloodDonor],
    },
  },
  {
    title: "Relief",
    text: "Meals for 1,000 people a day, 15,000+ grain kits and help for families in the Sangli floods.",
    link: ["See our relief work", "/relief"],
    photos: {
      main: photos.kitchenServing,
      circles: [photos.kitchenBhakri, photos.grainKits],
    },
  },
];

// Four photos from the field: large, small, small, wide.
export const fieldPhotos = [
  { photo: photos.electronics, caption: "Hands-on electronics" },
  { photo: photos.saplings, caption: "Saplings tied to stakes" },
  { photo: photos.toiletInterior, caption: "Inside a school toilet block" },
  { photo: photos.healthCamp, caption: "Health services in the community" },
];
