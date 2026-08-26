export interface PlanStep {
  step: string;
  description: string;
  time: string;
}

export interface Plan {
  totalTime: string;
  steps: PlanStep[];
}
