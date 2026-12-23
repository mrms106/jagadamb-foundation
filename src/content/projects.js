import { photos } from "./photos";
import { areas, impactStats } from "./site";

// Photos and before/after pairs for each area on the Projects page.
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
    photos: [
      { photo: photos.robotics, caption: "Practical technical training" },
      { photo: photos.computerLab, caption: "Computer lab session" },
      { photo: photos.electronics, caption: "Hands-on electronics" },
    ],
  },
  healthcare: {
    photos: [
      { photo: photos.ambulance, caption: "Ambulance for patient transport" },
      { photo: photos.healthCamp, caption: "Bringing health services closer to communities" },
    ],
  },
  "humanitarian-relief": {
    photos: [
      { photo: photos.hearingAid, caption: "Free hearing aid distribution programme" },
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
