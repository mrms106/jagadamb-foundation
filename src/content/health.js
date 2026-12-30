import { photos } from "./photos";

// Words of the Health page. Source: the foundation's own profile booklets.
// The page never promises that a service is open today: visitors are asked to call.

export const checks = [
  { title: "Vital signs", text: "Basic readings such as pulse and blood pressure." },
  { title: "Heart", text: "A 12-lead ECG, which records the beat of the heart." },
  { title: "Ear, nose, throat", text: "An examination of all three." },
  { title: "Mouth", text: "An oral examination." },
  { title: "Breast", text: "A breast examination." },
  { title: "Blood", text: "Sugar, blood count, liver, kidney and lipid tests." },
  { title: "Lungs", text: "A test of how well the lungs work." },
];

export const cardUses = [
  {
    title: "One health ID",
    text: "A 14-digit number of your own, on a card and on the phone.",
  },
  {
    title: "Records in one place",
    text: "Prescriptions, reports and scans are stored in the app, not in a bag of old papers.",
  },
  {
    title: "A code for emergencies",
    text: "A QR code that helps find your health details quickly.",
  },
  {
    title: "Help with hospital schemes",
    text: "One call for guidance on MJPJAY, the Urban Poor Health Scheme and the Charity Commissioner fund.",
  },
];

export const blood = [
  { value: 48, label: "Blood donation camps" },
  { value: 8000, plus: true, label: "People who gave blood" },
];

export const camps = [
  {
    title: "Hearing again",
    text: "About 1,200 people received digital hearing aids, worth Rs 1.5 crore in all, in Junnar, Ambegaon, Khed, Shirur-Haveli, Bhosari and Hadapsar.",
  },
  {
    title: "Young hearts",
    text: "More than 60 children with heart disease were examined at a camp and helped towards surgery.",
  },
  {
    title: "Children under 14",
    text: "A free health camp was held for children below the age of 14.",
  },
  {
    title: "Kirtankars and pravachankars",
    text: "A free health camp for those who spend their lives singing and speaking for others.",
  },
  {
    title: "Police on duty",
    text: "Police in the Shirur constituency received health kits and check-ups.",
  },
];

export const campPhotos = {
  main: photos.healthCamp,
  circles: [photos.campQueue, photos.childrenCamp],
};
