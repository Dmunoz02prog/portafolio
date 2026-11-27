import { Component, Input, signal } from '@angular/core';
import { Plan, PlanStep } from '../../models/ai-planner.model';
import { AiPlannerService } from '../../services/ai-planner.service';

@Component({
  selector: 'app-ai-planner',
  templateUrl: './ai-planner.html',
  styleUrl: './ai-planner.css',
})
export class AiPlannerComponent {

  @Input() translations!: any;

  isGenerating = signal(false);
  plan = signal<Plan | null>(null);
  errorMessage = signal<string | null>(null);

  constructor(private aiPlannerService: AiPlannerService) { }

  generatePlan(textarea: HTMLTextAreaElement): void {
    const idea = textarea.value.trim();

    if (!idea || this.isGenerating()) {
      return;
    }

    this.isGenerating.set(true);
    this.errorMessage.set(null);
    this.plan.set(null);

    this.aiPlannerService.generatePlan(idea).subscribe({
      next: (response) => {
        this.plan.set(response);
        this.isGenerating.set(false);
      },
      error: (error) => {
        console.error('Error al generar el plan:', error);

        this.errorMessage.set(
          'No fue posible generar el plan. Inténtalo nuevamente dentro de 5 minutos.'
        );

        this.isGenerating.set(false);
      }
    });
  }
}