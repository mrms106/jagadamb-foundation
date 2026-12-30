import { photos } from "./photos";

// The foundation's story, from its profile. One step is shown after another.
export const story = [
  {
    word: "सेवा",
    meaning: "Seva",
    text: "Jagdamb Social Foundation was established with a vision inspired by Hon. MP Dr. Amol Kolhe, rooted in the belief that meaningful social change begins with Seva, compassion and collective responsibility. The Foundation was established in 2020.",
  },
  {
    word: "समाज",
    meaning: "Society",
    text: "Guided by this vision, the Foundation works towards building an educated, healthy, self-reliant and environmentally conscious society.",
  },
  {
    word: "कार्य",
    meaning: "Work",
    text: "Our initiatives span education and school transformation, healthcare, women empowerment through Self-Help Groups, skill development, environmental conservation and humanitarian assistance. The Foundation has also worked in employment, agriculture and sports.",
  },
];

export const belief =
  "Social transformation is not achieved through isolated acts of charity, but through *consistent efforts* that empower people and strengthen communities.";

// The people the work is for, from the foundation's profile booklet.
export const people = [
  {
    title: "Children",
    text: "Rural children need good schools, clean toilets and care when they are ill.",
  },
  {
    title: "Women",
    text: "Women should be active in society and also earn an income of their own.",
  },
  {
    title: "Young people",
    text: "Training turns a young person without a skill into someone the whole community can rely on.",
  },
  {
    title: "Families",
    text: "Health programmes support families, so that a whole village stays healthier.",
  },
];

export const peoplePhotos = {
  main: photos.children,
  circles: [photos.kitchenBhakri, photos.robotics],
};

// Where the work has reached. Google also reads the names of these places.
export const places = [
  { name: "Junnar", text: "Supplies for 865 tribal families, hearing aids and health safety kits" },
  { name: "Khed", text: "Renewed schools at Nimgaon, hearing aids and health safety kits" },
  { name: "Ambegaon", text: "Hearing aids and health safety kits" },
  { name: "Shirur", text: "Vaccination of 50,000 people, and check-ups for the police" },
  { name: "Hadapsar", text: "A community kitchen, hearing aids and health safety kits" },
  { name: "Bhosari", text: "A community kitchen, hearing aids and health safety kits" },
  { name: "Yedgaon", text: "Free fodder and water for cattle" },
  { name: "Sangli", text: "Food, meals and drinking water during the floods" },
];
