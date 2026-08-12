import { Component, inject, effect, ElementRef } from '@angular/core';
import { FormService } from '../../services/form.service';
import { AnimationService } from '../../services/animation.service';
import { STEPS } from '../../models/form.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  protected readonly formService = inject(FormService);
  protected readonly steps = STEPS;

  private readonly animationService = inject(AnimationService);
  private readonly element = inject(ElementRef<HTMLElement>);

  constructor() {
    effect(() => {
      const current = this.formService.currentStep();

      requestAnimationFrame(() => {
        const buttons = Array.from(
          this.element.nativeElement.querySelectorAll(`[data-step="${current}"]`)
        ) as HTMLElement[];

        buttons.forEach((button) => this.animationService.pulseStepIndicator(button));
      });
    });
  }
}
