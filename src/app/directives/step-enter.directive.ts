import { Directive, ElementRef, inject, AfterViewInit } from '@angular/core';
import { AnimationService } from '../services/animation.service';
import { FormService } from '../services/form.service';

@Directive({
  selector: '[appStepEnter]',
  standalone: true,
})
export class StepEnterDirective implements AfterViewInit {
  private readonly element = inject(ElementRef<HTMLElement>);
  private readonly animationService = inject(AnimationService);
  private readonly formService = inject(FormService);

  ngAfterViewInit(): void {
    this.animationService.animateStepEnter(
      this.element.nativeElement,
      this.formService.navigationDirection()
    );
  }
}
