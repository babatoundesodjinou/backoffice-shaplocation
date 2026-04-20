import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';

@Component({
  selector: 'shap-payment-list',
  standalone: true,
  imports: [CommonModule, SimplePageComponent, DataTableComponent],
  templateUrl: './payment-list.component.html',
  styleUrl: './payment-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PaymentListComponent {
  readonly payments = [
    { amount: 120000, method: 'Wave', status: 'Complété', date: '2026-04-20', reference: 'PAY-001' },
    { amount: 85000, method: 'Moov', status: 'En attente', date: '2026-04-19', reference: 'PAY-002' }
  ];
}
