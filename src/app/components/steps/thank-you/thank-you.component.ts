import { Component } from '@angular/core';
import { ThankYouEnterDirective } from '../../../directives/thank-you-enter.directive';

@Component({
  selector: 'app-thank-you',
  standalone: true,
  imports: [ThankYouEnterDirective],
  templateUrl: './thank-you.component.html',
})
export class ThankYouComponent {}
