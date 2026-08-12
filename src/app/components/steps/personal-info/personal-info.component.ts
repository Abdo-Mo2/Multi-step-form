import { Component, inject, signal, ElementRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormService } from '../../../services/form.service';
import { FormNavigationComponent } from '../../form-navigation/form-navigation.component';
import { StepEnterDirective } from '../../../directives/step-enter.directive';

@Component({
  selector: 'app-personal-info',
  standalone: true,
  imports: [FormsModule, FormNavigationComponent, StepEnterDirective],
  templateUrl: './personal-info.component.html',
})
export class PersonalInfoComponent {
  protected readonly formService = inject(FormService);

  protected readonly errors = signal<{ name?: string; email?: string; phone?: string }>({});

  protected get personalInfo() {
    return this.formService.formData().personalInfo;
  }

  protected onFieldChange(field: 'name' | 'email' | 'phone', value: string): void {
    this.formService.updatePersonalInfo(field, value);
    this.errors.update((e) => ({ ...e, [field]: undefined }));
  }

  protected validate(): boolean {
    const name = this.personalInfo.name.trim();
    const email = this.personalInfo.email.trim();
    const phone = this.personalInfo.phone.trim();
    const newErrors: { name?: string; email?: string; phone?: string } = {};

    if (!name) {
      newErrors.name = 'This field is required';
    } else if (!/^[a-zA-Z\s'-]+$/.test(name)) {
      newErrors.name = 'Please enter a valid name';
    } else if (name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!email) {
      newErrors.email = 'This field is required';
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!phone) {
      newErrors.phone = 'This field is required';
    } else if (!/^\+?[\d\s\-().]+$/.test(phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    } else {
      const digits = phone.replace(/\D/g, '');
      if (digits.length < 7 || digits.length > 15) {
        newErrors.phone = 'Please enter a valid phone number';
      }
    }

    this.errors.set(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  protected onNext(): void {
    if (this.validate()) {
      this.formService.nextStep();
    }
  }
}
