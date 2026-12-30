import { photos } from "./photos";

export const partnerSteps = [
  {
    title: "Tell us your focus",
    text: "Share the cause, place and budget you have in mind.",
  },
  {
    title: "Choose the work together",
    text: "We match your focus with a need in one of our six areas.",
  },
  {
    title: "Agree the plan first",
    text: "Scope, timeline and reporting are settled before work begins.",
  },
];

// Work that companies have already been part of, from the profile booklet.
export const csrProof = [
  {
    value: 50000,
    title: "People vaccinated in Shirur",
    text: "COVID-19 vaccines from the Serum Institute of India, given through CSR funds.",
  },
  {
    value: 60,
    plus: true,
    title: "Companies at one job drive",
    text: "More than 750 young people were offered jobs.",
  },
];

export const csrPhotos = {
  main: photos.trainingHall,
  circles: [photos.vaccinationQueue],
};
