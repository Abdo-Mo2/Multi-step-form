import { Injectable } from '@angular/core';
import gsap from 'gsap';

export type NavigationDirection = 'forward' | 'back';

@Injectable({ providedIn: 'root' })
export class AnimationService {
  animateCardEntrance(element: HTMLElement): void {
    gsap.from(element, {
      opacity: 0,
      y: 24,
      scale: 0.98,
      duration: 0.65,
      ease: 'power2.out',
    });
  }

  animateStepEnter(element: HTMLElement, direction: NavigationDirection = 'forward'): void {
    const x = direction === 'forward' ? 48 : -48;

    gsap.fromTo(
      element,
      { opacity: 0, x },
      { opacity: 1, x: 0, duration: 0.45, ease: 'power2.out' }
    );

    const items = element.querySelectorAll('[data-animate-item]');
    if (items.length) {
      gsap.from(items, {
        opacity: 0,
        y: 18,
        duration: 0.38,
        stagger: 0.07,
        ease: 'power2.out',
        delay: 0.12,
      });
    }
  }

  animateThankYou(element: HTMLElement): void {
    const icon = element.querySelector('[data-thank-you-icon]');
    const title = element.querySelector('[data-thank-you-title]');
    const text = element.querySelector('[data-thank-you-text]');

    const timeline = gsap.timeline();

    if (icon) {
      timeline.from(icon, {
        scale: 0,
        rotation: -12,
        opacity: 0,
        duration: 0.65,
        ease: 'back.out(1.8)',
      });
    }

    if (title) {
      timeline.from(
        title,
        { opacity: 0, y: 22, duration: 0.42, ease: 'power2.out' },
        '-=0.25'
      );
    }

    if (text) {
      timeline.from(
        text,
        { opacity: 0, y: 16, duration: 0.42, ease: 'power2.out' },
        '-=0.2'
      );
    }
  }

  pulseStepIndicator(element: HTMLElement): void {
    gsap.fromTo(
      element,
      { scale: 1.35 },
      { scale: 1, duration: 0.4, ease: 'back.out(2)' }
    );
  }

  animateSelection(element: HTMLElement): void {
    gsap.fromTo(
      element,
      { scale: 0.97 },
      { scale: 1, duration: 0.28, ease: 'power2.out' }
    );
  }
}
