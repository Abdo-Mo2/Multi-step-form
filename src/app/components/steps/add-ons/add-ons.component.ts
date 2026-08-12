import { Component, inject } from '@angular/core';
import { FormService } from '../../../services/form.service';
import { FormNavigationComponent } from '../../form-navigation/form-navigation.component';
import { StepEnterDirective } from '../../../directives/step-enter.directive';
import { ADDON_PRICES, AddOnKey } from '../../../models/form.model';

@Component({
  selector: 'app-add-ons',
  standalone: true,
  imports: [FormNavigationComponent, StepEnterDirective],
  templateUrl: './add-ons.component.html',
})
export class AddOnsComponent {
  protected readonly formService = inject(FormService);
  protected readonly addOns = Object.entries(ADDON_PRICES) as [
    AddOnKey,
    (typeof ADDON_PRICES)[AddOnKey],
  ][];

  protected get selectedAddOns() {
    return this.formService.formData().addOns;
  }

  protected get billing() {
    return this.formService.formData().billing;
  }

  protected isSelected(key: AddOnKey): boolean {
    return this.selectedAddOns[key];
  }

  protected toggleAddOn(key: AddOnKey): void {
    this.formService.toggleAddOn(key);
  }

  protected getPrice(key: AddOnKey): string {
    const price = ADDON_PRICES[key][this.billing];
    return this.billing === 'monthly' ? `+$${price}/mo` : `+$${price}/yr`;
  }

  protected onNext(): void {
    this.formService.nextStep();
  }
}
