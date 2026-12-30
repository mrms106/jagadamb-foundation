import { photos } from "./photos";

// Words of the Relief page. Source: the foundation's own profile booklets.

export const kitchen = {
  days: 30,
  photos: {
    main: photos.kitchenServing,
    circles: [photos.kitchenCooking, photos.kitchenBhakri],
  },
};

// The stops along the road, one after another.
export const stops = [
  {
    value: 15000,
    plus: true,
    title: "Grain kits",
    text: "Given to people who were stranded by the lockdown.",
    photo: photos.grainKits,
  },
  {
    value: 50000,
    title: "Masks and other supplies",
    text: "Masks, sanitisers and gloves for nurses, Asha volunteers, police, tehsil staff, teachers and health centres. Health safety kits also went to doctors, nurses, revenue staff and teachers in Junnar, Khed, Ambegaon, Shirur-Haveli, Hadapsar and Bhosari.",
    photo: photos.hospitalKits,
    focus: "72% 50%",
  },
  {
    value: 865,
    title: "Tribal families in Junnar",
    text: "Essential supplies taken to families across Junnar taluka.",
    photo: photos.suppliesJunnar,
  },
  {
    value: 50000,
    title: "People vaccinated in Shirur",
    text: "COVID-19 vaccination carried out with support from the Serum Institute.",
    photo: photos.vaccinationQueue,
  },
];
