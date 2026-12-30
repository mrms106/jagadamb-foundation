import { contact } from "./site";

// Questions on the Contact page. The answer may end with a link: [words, address].
export const questions = [
  {
    question: "Where is the foundation?",
    answer: `Our address is ${contact.address}, ${contact.region}. Please call before you visit.`,
    link: [`Call ${contact.phone}`, contact.phoneHref],
  },
  {
    question: "Where does the foundation work?",
    answer:
      "Work has reached Junnar, Khed, Ambegaon, Shirur, Hadapsar and Bhosari in Pune district, and Sangli during the floods.",
    link: ["See the places", "/about#places"],
  },
  {
    question: "How can I volunteer?",
    answer: "Fill in the volunteer form. Choose the work you like and when you are free.",
    link: ["Open the volunteer form", "/volunteer"],
  },
  {
    question: "How can my company help?",
    answer:
      "Companies can support schools, water, health, skills and livelihoods through CSR. We agree the plan with you before work begins.",
    link: ["Read about CSR", "/csr"],
  },
  {
    question: "When is the next health camp?",
    answer: "Dates and services can change, so please call us. We will tell you what is available and where.",
    link: ["See our health work", "/health"],
  },
];
