import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SimplePageComponent } from '../../shared/components/simple-page/simple-page.component';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';

@Component({
  selector: 'shap-reports',
  standalone: true,
  imports: [CommonModule, SimplePageComponent, StatCardComponent],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReportsComponent {
  readonly tab = signal<'articles' | 'companies' | 'payments' | 'users'>('articles');
}
