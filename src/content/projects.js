import { photos } from "./photos";
import { areas, impactStats } from "./site";

// Facts, photos and before/after pairs for each area on the Projects page.
const media = {
  education: {
    comparisons: [
      {
        title: "New English School, Nimgaon",
        before: photos.schoolBefore,
        after: photos.schoolAfter,
      },
      {
        title: "A classroom made new",
        small: true,
        before: photos.classroomBefore,
        after: photos.classroomAfter,
      },
    ],
    photos: [
      { photo: photos.schoolMural, caption: "Zilla Parishad primary school, Nimgaon Khandoba" },
      { photo: photos.toiletBlock, caption: "School toilet block with washing taps" },
      { photo: photos.toiletInterior, caption: "Inside the tiled toilet block" },
    ],
  },
  environment: {
    comparisons: [
      {
        title: "Lake rejuvenation",
        before: photos.lakeBefore,
        after: photos.lakeAfter,
      },
    ],
    photos: [
      { photo: photos.plantation, caption: "Plantation drive" },
      { photo: photos.saplings, caption: "Saplings supported with stakes" },
      { photo: photos.plantationField, caption: "Restoring green cover" },
    ],
  },
  "skill-development": {
    facts: ["750+ young people were offered jobs through a job drive with 60+ companies."],
    photos: [
      { photo: photos.robotics, caption: "Practical technical training" },
      { photo: photos.computerLab, caption: "Computer lab session" },
      { photo: photos.electronics, caption: "Hands-on electronics" },
    ],
  },
  healthcare: {
    facts: [
      "About 1,200 people received digital hearing aids worth Rs 1.5 crore.",
      "8,000+ people gave blood at 48 donation camps.",
      "More than 60 children with heart disease were examined and helped towards surgery.",
    ],
    more: ["See our health work", "/health"],
    photos: [
      { photo: photos.ambulance, caption: "Ambulance for patient transport" },
      { photo: photos.healthCamp, caption: "Bringing health services closer to communities" },
      { photo: photos.bloodCamp, caption: "Blood donation camp" },
    ],
  },
  "humanitarian-relief": {
    facts: [
      "15,000+ grain kits were given to people stranded by the COVID-19 lockdown.",
      "Kitchens in Hadapsar and Bhosari fed 1,000 people a day for a month.",
      "Families in the Sangli floods received food, meals and water.",
    ],
    more: ["See our relief work", "/relief"],
    photos: [
      { photo: photos.hearingAid, caption: "Free hearing aid distribution programme" },
      { photo: photos.kitchenServing, caption: "Meals served outdoors during COVID-19" },
      { photo: photos.sangliFlood, caption: "Flood water in Sangli" },
    ],
  },
};

const statAreas = {
  education: ["Education"],
  environment: ["Environment", "Water conservation"],
  "women-empowerment": ["Women empowerment"],
  "skill-development": ["Livelihoods"],
  healthcare: ["Healthcare"],
  "humanitarian-relief": [],
};

export const projects = areas.map((area) => ({
  ...area,
  ...media[area.id],
  stats: impactStats.filter((stat) => statAreas[area.id].includes(stat.area)),
}));
