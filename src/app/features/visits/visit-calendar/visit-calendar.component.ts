import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';

@Component({
  selector: 'shap-visit-calendar',
  standalone: true,
  imports: [CommonModule, SimplePageComponent],
  templateUrl: './visit-calendar.component.html',
  styleUrl: './visit-calendar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VisitCalendarComponent {}
