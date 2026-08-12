import { Component, inject, ElementRef, viewChild, AfterViewInit } from '@angular/core';
import { FormService } from './services/form.service';
import { AnimationService } from './services/animation.service';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { PersonalInfoComponent } from './components/steps/personal-info/personal-info.component';
import { PlanSelectionComponent } from './components/steps/plan-selection/plan-selection.component';
import { AddOnsComponent } from './components/steps/add-ons/add-ons.component';
import { SummaryComponent } from './components/steps/summary/summary.component';
import { ThankYouComponent } from './components/steps/thank-you/thank-you.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    SidebarComponent,
    PersonalInfoComponent,
    PlanSelectionComponent,
    AddOnsComponent,
    SummaryComponent,
    ThankYouComponent,
  ],
  templateUrl: './app.component.html',
})
export class AppComponent implements AfterViewInit {
  protected readonly formService = inject(FormService);
  private readonly animationService = inject(AnimationService);
  private readonly formCard = viewChild<ElementRef<HTMLElement>>('formCard');

  ngAfterViewInit(): void {
    const card = this.formCard()?.nativeElement;
    if (card) {
      this.animationService.animateCardEntrance(card);
    }
  }
}
