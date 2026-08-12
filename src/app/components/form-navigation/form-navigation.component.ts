import { Component, inject, input, output } from '@angular/core';
import { FormService } from '../../services/form.service';

@Component({
  selector: 'app-form-navigation',
  standalone: true,
  templateUrl: './form-navigation.component.html',
})
export class FormNavigationComponent {
  protected readonly formService = inject(FormService);

  readonly confirmLabel = input('Next Step');
  readonly next = output<void>();

  protected onBack(): void {
    this.formService.previousStep();
  }

  protected onNext(): void {
    this.next.emit();
  }
}
