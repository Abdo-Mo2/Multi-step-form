export type PlanType = 'arcade' | 'advanced' | 'pro';
export type BillingCycle = 'monthly' | 'yearly';
export type AddOnKey = 'onlineService' | 'largerStorage' | 'customizableProfile';

export interface AddOns {
  onlineService: boolean;
  largerStorage: boolean;
  customizableProfile: boolean;
}

export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
}

export interface FormData {
  personalInfo: PersonalInfo;
  plan: PlanType | null;
  billing: BillingCycle;
  addOns: AddOns;
}

export interface StepConfig {
  number: number;
  title: string;
  description: string;
}

export const STEPS: StepConfig[] = [
  { number: 1, title: 'Your Info', description: 'Personal info' },
  { number: 2, title: 'Select Plan', description: 'Select plan' },
  { number: 3, title: 'Add-ons', description: 'Add-ons' },
  { number: 4, title: 'Summary', description: 'Summary' },
];

export const PLAN_PRICES: Record<
  PlanType,
  { monthly: number; yearly: number; label: string; icon: string }
> = {
  arcade: {
    monthly: 9,
    yearly: 90,
    label: 'Arcade',
    icon: '/assets/images/icon-arcade.svg',
  },
  advanced: {
    monthly: 12,
    yearly: 120,
    label: 'Advanced',
    icon: '/assets/images/icon-advanced.svg',
  },
  pro: {
    monthly: 15,
    yearly: 150,
    label: 'Pro',
    icon: '/assets/images/icon-pro.svg',
  },
};

export const ADDON_PRICES: Record<
  AddOnKey,
  { monthly: number; yearly: number; label: string; description: string }
> = {
  onlineService: {
    monthly: 1,
    yearly: 10,
    label: 'Online service',
    description: 'Access to multiplayer games',
  },
  largerStorage: {
    monthly: 2,
    yearly: 20,
    label: 'Larger storage',
    description: 'Extra 1TB of cloud save',
  },
  customizableProfile: {
    monthly: 2,
    yearly: 20,
    label: 'Customizable Profile',
    description: 'Custom theme on your profile',
  },
};
