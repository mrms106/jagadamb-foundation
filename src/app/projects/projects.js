import { areas, impactStats } from "@/lib/site";
import classroomBefore from "@/assets/photos/classroom-before.jpg";
import classroomAfter from "@/assets/photos/classroom-after.jpg";
import schoolBefore from "@/assets/photos/school-before.jpg";
import schoolAfter from "@/assets/photos/school-after.jpg";
import toiletBlock from "@/assets/photos/toilet-block.jpg";
import toiletInterior from "@/assets/photos/toilet-interior.jpg";
import schoolMural from "@/assets/photos/school-mural.jpg";
import lakeBefore from "@/assets/photos/lake-before.jpg";
import lakeAfter from "@/assets/photos/lake-after.jpg";
import plantation from "@/assets/photos/plantation.jpg";
import saplings from "@/assets/photos/saplings.jpg";
import plantationField from "@/assets/photos/plantation-field.jpg";
import robotics from "@/assets/photos/robotics.jpg";
import computerLab from "@/assets/photos/computer-lab.jpg";
import electronics from "@/assets/photos/electronics.jpg";
import ambulance from "@/assets/photos/ambulance.jpg";
import healthCamp from "@/assets/photos/health-camp.jpg";
import hearingAid from "@/assets/photos/hearing-aid.jpg";

// Photos come from the foundation's profile presentation.
const media = {
  education: {
    comparisons: [
      {
        title: "New English School, Nimgaon",
        before: {
          image: schoolBefore,
          alt: "School building at Nimgaon with faded walls before the work",
        },
        after: {
          image: schoolAfter,
          alt: "The school building freshly painted in cream and blue",
        },
      },
      {
        title: "A classroom made new",
        before: {
          image: classroomBefore,
          alt: "Workers repairing a bare stone and cement classroom wall",
        },
        after: {
          image: classroomAfter,
          alt: "Finished classroom with yellow walls, tiled floor and a fan",
        },
      },
    ],
    photos: [
      {
        image: schoolMural,
        alt: "Colourful painted walls at a Zilla Parishad primary school",
        caption: "Zilla Parishad primary school, Nimgaon Khandoba",
      },
      {
        image: toiletBlock,
        alt: "Yellow school toilet block with washing taps outside",
        caption: "School toilet block with washing taps",
      },
      {
        image: toiletInterior,
        alt: "Clean tiled corridor inside the toilet block",
        caption: "Inside the tiled toilet block",
      },
    ],
  },
  environment: {
    comparisons: [
      {
        title: "Lake rejuvenation",
        before: {
          image: lakeBefore,
          alt: "Water body under excavation with a shallow pool of water",
        },
        after: {
          image: lakeAfter,
          alt: "The reshaped water body with its lining in place",
        },
      },
    ],
    photos: [
      {
        image: plantation,
        alt: "Rows of young saplings on open land with trees behind",
        caption: "Plantation drive",
      },
      {
        image: saplings,
        alt: "Saplings tied to stakes under a large tree",
        caption: "Saplings supported with stakes",
      },
      {
        image: plantationField,
        alt: "Newly planted field with a tree line behind it",
        caption: "Restoring green cover",
      },
    ],
  },
  "skill-development": {
    photos: [
      {
        image: robotics,
        alt: "Young men and women gathered around a robotic arm in training",
        caption: "Practical technical training",
      },
      {
        image: computerLab,
        alt: "Trainer speaking to students in a computer lab",
        caption: "Computer lab session",
      },
      {
        image: electronics,
        alt: "Students working on an electronics kit",
        caption: "Hands-on electronics",
      },
    ],
  },
  healthcare: {
    photos: [
      {
        image: ambulance,
        alt: "Ambulance with its stretcher out, decorated with garlands",
        caption: "Ambulance for patient transport",
      },
      {
        image: healthCamp,
        alt: "Doctors and community members around a table of medicines",
        caption: "Bringing health services closer to communities",
      },
    ],
  },
  "humanitarian-relief": {
    photos: [
      {
        image: hearingAid,
        alt: "Large group photographed at a free hearing aid distribution programme",
        caption: "Free hearing aid distribution programme",
      },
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
