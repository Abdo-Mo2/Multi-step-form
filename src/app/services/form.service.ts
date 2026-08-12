import { Injectable, signal, computed } from '@angular/core';
import {
  FormData,
  PlanType,
  BillingCycle,
  AddOnKey,
  PLAN_PRICES,
  ADDON_PRICES,
} from '../models/form.model';

export type NavigationDirection = 'forward' | 'back';

const INITIAL_FORM_DATA: FormData = {
  personalInfo: { name: '', email: '', phone: '' },
  plan: null,
  billing: 'monthly',
  addOns: {
    onlineService: false,
    largerStorage: false,
    customizableProfile: false,
  },
};

@Injectable({ providedIn: 'root' })
export class FormService {
  readonly currentStep = signal(1);
  readonly maxStepReached = signal(1);
  readonly isSubmitted = signal(false);
  readonly navigationDirection = signal<NavigationDirection>('forward');
  readonly formData = signal<FormData>({ ...INITIAL_FORM_DATA });

  readonly totalPrice = computed(() => {
    const data = this.formData();
    if (!data.plan) return 0;

    const planPrice = PLAN_PRICES[data.plan][data.billing];
    const addOnTotal = (Object.keys(data.addOns) as AddOnKey[]).reduce(
      (sum, key) =>
        data.addOns[key] ? sum + ADDON_PRICES[key][data.billing] : sum,
      0
    );

    return planPrice + addOnTotal;
  });

  goToStep(step: number): void {
    if (step >= 1 && step <= 4 && step <= this.maxStepReached()) {
      this.navigationDirection.set(step < this.currentStep() ? 'back' : 'forward');
      this.currentStep.set(step);
    }
  }

  nextStep(): void {
    if (this.currentStep() < 4) {
      this.navigationDirection.set('forward');
      const next = this.currentStep() + 1;
      this.currentStep.set(next);
      if (next > this.maxStepReached()) {
        this.maxStepReached.set(next);
      }
    }
  }

  previousStep(): void {
    if (this.currentStep() > 1) {
      this.navigationDirection.set('back');
      this.currentStep.update((s) => s - 1);
    }
  }

  updatePersonalInfo(field: keyof FormData['personalInfo'], value: string): void {
    this.formData.update((data) => ({
      ...data,
      personalInfo: { ...data.personalInfo, [field]: value },
    }));
  }

  selectPlan(plan: PlanType): void {
    this.formData.update((data) => ({ ...data, plan }));
  }

  setBilling(billing: BillingCycle): void {
    this.formData.update((data) => ({ ...data, billing }));
  }

  toggleAddOn(key: AddOnKey): void {
    this.formData.update((data) => ({
      ...data,
      addOns: { ...data.addOns, [key]: !data.addOns[key] },
    }));
  }

  confirmOrder(): void {
    this.navigationDirection.set('forward');
    this.isSubmitted.set(true);
  }

  getPlanPrice(plan: PlanType, billing: BillingCycle): number {
    return PLAN_PRICES[plan][billing];
  }

  getAddOnPrice(key: AddOnKey, billing: BillingCycle): number {
    return ADDON_PRICES[key][billing];
  }
}
