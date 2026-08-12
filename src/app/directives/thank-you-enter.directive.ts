import { Directive, ElementRef, inject, AfterViewInit } from '@angular/core';
import { AnimationService } from '../services/animation.service';

@Directive({
  selector: '[appThankYouEnter]',
  standalone: true,
})
export class ThankYouEnterDirective implements AfterViewInit {
  private readonly element = inject(ElementRef<HTMLElement>);
  private readonly animationService = inject(AnimationService);

  ngAfterViewInit(): void {
    this.animationService.animateThankYou(this.element.nativeElement);
  }
}
