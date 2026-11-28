export type ReadingPathStop = {
  href: string;
  label: string;
};

export type ReadingPath = {
  id: string;
  title: string;
  href: string;
  description: string;
  links: ReadingPathStop[];
};

export const READING_PATHS: ReadingPath[] = [
  {
    id: "understand-celiac",
    title: "Understand Celiac Disease",
    href: "/pages/overview",
    description: "Start with what celiac disease is, why it develops, and how gluten triggers intestinal injury.",
    links: [
      { href: "/pages/overview", label: "Overview" },
      { href: "/pages/symptoms", label: "Symptoms" },
      { href: "/pages/causes", label: "Causes & genetics" },
      { href: "/pages/mechanism", label: "How it works" },
    ],
  },
  {
    id: "after-diagnosis",
    title: "Get Oriented After Diagnosis",
    href: "/pages/diagnosis",
    description: "Walk through testing, starting a gluten-free diet, and what ongoing follow-up looks like.",
    links: [
      { href: "/pages/diagnosis", label: "Diagnosis" },
      { href: "/pages/management", label: "Management" },
      { href: "/pages/follow-up-after-diagnosis", label: "Follow-up" },
      { href: "/pages/gluten-free-diet", label: "Gluten-free diet" },
    ],
  },
  {
    id: "gluten-exposure",
    title: "Navigate Gluten Exposure",
    href: "/pages/gluten-exposure-and-cross-contamination",
    description: "Make sense of cross-contact, 20 ppm labels, oats, and what to look at if symptoms linger.",
    links: [
      { href: "/pages/gluten-exposure-and-cross-contamination", label: "Cross-contact" },
      { href: "/pages/gluten-thresholds", label: "Gluten thresholds" },
      { href: "/pages/oats", label: "Oats" },
      { href: "/pages/non-responsive-celiac", label: "Persistent symptoms" },
    ],
  },
  {
    id: "complications-recovery",
    title: "Track Complications & Recovery",
    href: "/pages/malabsorption",
    description: "Understand nutrient deficiencies, iron-deficiency anemia, bone health, and long-term healing.",
    links: [
      { href: "/pages/malabsorption", label: "Malabsorption" },
      { href: "/pages/iron-deficiency-anemia", label: "Iron-deficiency anemia" },
      { href: "/pages/osteoporosis-celiac", label: "Bone health" },
      { href: "/follow-up", label: "Follow-up checklist" },
    ],
  },
  {
    id: "emerging-therapies",
    title: "Explore Active Research",
    href: "/research",
    description: "See what scientists and trials are testing across diagnosis, gluten thresholds, drug candidates, and recovery.",
    links: [
      { href: "/research?perspective=diagnosis", label: "Diagnosis & testing" },
      { href: "/research?perspective=diet", label: "Diet & exposure" },
      { href: "/research?perspective=drug-candidates", label: "Drug candidates" },
      { href: "/research?perspective=complications", label: "Complications & recovery" },
      { href: "/research?perspective=mechanism", label: "Biology & mechanism" },
    ],
  },
];

export type ReadingPathPosition = {
  path: ReadingPath;
  index: number;
  total: number;
  prev?: ReadingPathStop;
  next?: ReadingPathStop;
};

export function findReadingPathPosition(pathname: string): ReadingPathPosition | null {
  for (const path of READING_PATHS) {
    const index = path.links.findIndex((stop) => stop.href === pathname);
    if (index !== -1) {
      return {
        path,
        index,
        total: path.links.length,
        prev: index > 0 ? path.links[index - 1] : undefined,
        next: index < path.links.length - 1 ? path.links[index + 1] : undefined,
      };
    }
  }
  return null;
}
