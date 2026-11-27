export interface PlanStep {
  step: string;
  description: string;
  time: string;
}

export interface Plan {
  title: string;
  summary: string;
  complexity: string;
  totalTime: string;
  technologies: string[];
  steps: PlanStep[];
}