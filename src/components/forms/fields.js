import { areas } from "@/content/site";

const name = {
  name: "name",
  label: "Full name",
  type: "text",
  required: true,
  missing: "Enter your full name.",
  autoComplete: "name",
};

const phone = {
  name: "phone",
  label: "Phone number",
  type: "tel",
  required: true,
  missing: "Enter your phone number.",
  autoComplete: "tel",
};

const email = {
  name: "email",
  label: "Email",
  type: "email",
  required: true,
  missing: "Enter your email address.",
  autoComplete: "email",
};

export const volunteerFields = [
  name,
  phone,
  email,
  {
    name: "city",
    label: "City or village",
    type: "text",
    required: true,
    missing: "Enter your city or village.",
    autoComplete: "address-level2",
  },
  {
    name: "interests",
    label: "Where would you like to help?",
    type: "choices",
    required: true,
    missing: "Choose at least one area.",
    options: areas.map((area) => area.title),
    wide: true,
  },
  {
    name: "availability",
    label: "When are you free?",
    type: "select",
    required: true,
    missing: "Choose when you are free.",
    options: ["Weekdays", "Weekends", "Both", "Only for specific events"],
    wide: true,
  },
  {
    name: "message",
    label: "Your skills, or anything you want to tell us",
    type: "textarea",
    required: false,
    wide: true,
  },
];

export const contactFields = [
  name,
  phone,
  { ...email, wide: true },
  {
    name: "topic",
    label: "What is this about?",
    type: "select",
    required: true,
    missing: "Choose a topic.",
    options: [
      "Volunteering",
      "CSR partnership",
      "Supporting our work",
      "Asking for help",
      "Something else",
    ],
    wide: true,
  },
  {
    name: "message",
    label: "Your message",
    type: "textarea",
    required: true,
    missing: "Write your message.",
    wide: true,
  },
];
