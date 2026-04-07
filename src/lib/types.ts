export type SessionBlock = {
  label: string;
  duration: string;
  detail: string;
};

export type CurriculumDay = {
  day: number;
  title: string;
  focus: string;
  objectives: string[];
  videoIdeas: string[];
  practicalSteps: string[];
  morningWorkshop: { morning: string[]; workshop: string[] };
  homework: string[];
  eveningOptional: string;
  facilitatorNotes: string[];
  deliverables: string[];
};
