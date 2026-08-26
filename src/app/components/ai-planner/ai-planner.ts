import { Component, Input, signal } from '@angular/core';
import { Plan, PlanStep } from '../../models/ai-planner.model';

@Component({
  selector: 'app-ai-planner',
  templateUrl: './ai-planner.html',
  styleUrl: './ai-planner.css',
})
export class AiPlannerComponent {
  @Input() translations!: any;

  isGenerating = signal(false);
  plan = signal<Plan | null>(null);

  generatePlan(textarea: HTMLTextAreaElement): void {
    const idea = textarea.value.trim();
    if (!idea || this.isGenerating()) {
      return;
    }

    this.isGenerating.set(true);
    this.plan.set(null);

    setTimeout(() => {
      this.plan.set(this.buildMockPlan(idea));
      this.isGenerating.set(false);
    }, 1000);
  }

  private buildMockPlan(idea: string): Plan {
    const tr = this.translations;
    const complexity = Math.min(Math.max(Math.round(idea.length / 40), 1), 4);

    const steps: PlanStep[] = [
      { step: tr.steps.discovery, description: tr.steps.discoveryDesc, time: `${complexity} ${tr.days}` },
      { step: tr.steps.design, description: tr.steps.designDesc, time: `${complexity + 1} ${tr.days}` },
      { step: tr.steps.backend, description: tr.steps.backendDesc, time: `${complexity * 2} ${tr.weeks}` },
      { step: tr.steps.frontend, description: tr.steps.frontendDesc, time: `${complexity * 2} ${tr.weeks}` },
      { step: tr.steps.qa, description: tr.steps.qaDesc, time: `${complexity} ${tr.weeks}` },
    ];

    const totalWeeks = complexity * 5 + 1;
    return { totalTime: `${totalWeeks} ${tr.totalSuffix}`, steps };
  }
}