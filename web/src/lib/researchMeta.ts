export type ResearchPerspectiveId =
  | "diagnosis"
  | "diet"
  | "drug-candidates"
  | "complications"
  | "mechanism";

export type ResearchStageTone =
  | "early"
  | "clinical-trials"
  | "setback"
  | "emerging-tool"
  | "active-evidence";

export type ResearchCitation = {
  title: string;
  authors?: string;
  year?: string;
  venue?: string;
  type?: string;
  doi?: string;
  sourceId?: string;
};

export type ResearchItem = {
  slug: string;
  title: string;
  perspectives: ResearchPerspectiveId[];
  stage: string;
  stageTone?: ResearchStageTone;
  summary: string;
  whatsKnown: string[];
  openQuestions: string[];
  relatedPages: string[];
  deepDivePage?: string;
  conceptSlug?: string;
  graphAssertions?: Array<{ subject: string; predicate: string; object: string }>;
  lastReviewed?: string;
  citations: ResearchCitation[];
};

export type ResearchPerspectiveMeta = {
  id: ResearchPerspectiveId;
  label: string;
  shortLabel: string;
  description: string;
};

export const RESEARCH_PERSPECTIVES: ResearchPerspectiveMeta[] = [
  {
    id: "diagnosis",
    label: "Diagnosis & Testing",
    shortLabel: "Diagnosis",
    description: "New blood assays and exposure tests aimed at easier diagnosis and follow-up monitoring.",
  },
  {
    id: "diet",
    label: "Diet & Gluten Exposure",
    shortLabel: "Diet & Exposure",
    description: "Controlled dose-threshold studies, portable sensors, and modified-grain strategies.",
  },
  {
    id: "drug-candidates",
    label: "Drug Candidates",
    shortLabel: "Drug Candidates",
    description: "Investigational therapies being studied alongside — or to modify — the gluten-free diet.",
  },
  {
    id: "complications",
    label: "Complications & Recovery",
    shortLabel: "Complications",
    description: "Active clinical evidence on bone screening, persistent symptoms, and refractory disease.",
  },
  {
    id: "mechanism",
    label: "Biology & Mechanism",
    shortLabel: "Mechanism",
    description: "Research into intestinal barrier repair, immune pathways, and microbiome interactions.",
  },
];

const perspectiveMap = new Map(RESEARCH_PERSPECTIVES.map((p) => [p.id, p]));

export function getPerspectiveMeta(id: ResearchPerspectiveId): ResearchPerspectiveMeta {
  return (
    perspectiveMap.get(id) ?? {
      id,
      label: id,
      shortLabel: id,
      description: "",
    }
  );
}
