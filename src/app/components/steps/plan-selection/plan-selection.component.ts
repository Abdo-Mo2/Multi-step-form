import { Component, inject, signal } from '@angular/core';
import { FormService } from '../../../services/form.service';
import { FormNavigationComponent } from '../../form-navigation/form-navigation.component';
import { StepEnterDirective } from '../../../directives/step-enter.directive';
import { AnimationService } from '../../../services/animation.service';
import { PLAN_PRICES, PlanType } from '../../../models/form.model';

@Component({
  selector: 'app-plan-selection',
  standalone: true,
  imports: [FormNavigationComponent, StepEnterDirective],
  templateUrl: './plan-selection.component.html',
})
export class PlanSelectionComponent {
  protected readonly formService = inject(FormService);
  private readonly animationService = inject(AnimationService);
  protected readonly plans = Object.entries(PLAN_PRICES) as [PlanType, (typeof PLAN_PRICES)[PlanType]][];

  protected readonly planError = signal<string | null>(null);

  protected get selectedPlan() {
    return this.formService.formData().plan;
  }

  protected get billing() {
    return this.formService.formData().billing;
  }

  protected selectPlan(plan: PlanType, event: Event): void {
    this.formService.selectPlan(plan);
    this.planError.set(null);
    this.animationService.animateSelection(event.currentTarget as HTMLElement);
  }

  protected setBilling(isYearly: boolean): void {
    this.formService.setBilling(isYearly ? 'yearly' : 'monthly');
  }

  protected getPrice(plan: PlanType): string {
    const price = PLAN_PRICES[plan][this.billing];
    return this.billing === 'monthly' ? `$${price}/mo` : `$${price}/yr`;
  }

  protected onNext(): void {
    if (!this.selectedPlan) {
      this.planError.set('Please select a plan to continue');
      return;
    }
    this.formService.nextStep();
  }
}
