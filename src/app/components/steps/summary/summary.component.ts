import { Component, inject, computed } from '@angular/core';
import { FormService } from '../../../services/form.service';
import { FormNavigationComponent } from '../../form-navigation/form-navigation.component';
import { StepEnterDirective } from '../../../directives/step-enter.directive';
import { PLAN_PRICES, ADDON_PRICES, AddOnKey } from '../../../models/form.model';

@Component({
  selector: 'app-summary',
  standalone: true,
  imports: [FormNavigationComponent, StepEnterDirective],
  templateUrl: './summary.component.html',
})
export class SummaryComponent {
  protected readonly formService = inject(FormService);
  protected readonly PLAN_PRICES = PLAN_PRICES;

  protected readonly formData = this.formService.formData;

  protected readonly selectedAddOns = computed(() => {
    const data = this.formData();
    return (Object.keys(data.addOns) as AddOnKey[]).filter((key) => data.addOns[key]);
  });

  protected getPlanPrice(): string {
    const plan = this.formData().plan;
    if (!plan) return '';
    const billing = this.formData().billing;
    const price = PLAN_PRICES[plan][billing];
    const suffix = billing === 'monthly' ? '/mo' : '/yr';
    return `$${price}${suffix}`;
  }

  protected getAddOnLabel(key: AddOnKey): string {
    const billing = this.formData().billing;
    const price = ADDON_PRICES[key][billing];
    const suffix = billing === 'monthly' ? '/mo' : '/yr';
    return `${ADDON_PRICES[key].label} (+${price}${suffix})`;
  }

  protected getTotalSuffix(): string {
    return this.formData().billing === 'monthly' ? 'mo' : 'yr';
  }

  protected editPlan(): void {
    this.formService.goToStep(2);
  }

  protected onConfirm(): void {
    this.formService.confirmOrder();
  }
}
