import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';

@Component({
  selector: 'shap-subscription-list',
  standalone: true,
  imports: [CommonModule, SimplePageComponent, DataTableComponent],
  templateUrl: './subscription-list.component.html',
  styleUrl: './subscription-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SubscriptionListComponent {
  readonly subscriptions = [
    { subscriber: 'Shap Immo', plan: 'Pro', start: '2026-04-01', end: '2026-04-30', status: 'Actif', amount: 250000 },
    { subscriber: 'Bénin Homes', plan: 'Starter', start: '2026-04-10', end: '2026-04-17', status: 'Expire bientôt', amount: 50000 }
  ];
}
