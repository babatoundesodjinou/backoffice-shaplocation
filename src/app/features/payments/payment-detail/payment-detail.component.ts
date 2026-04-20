import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';
import { StatCardComponent } from '../../../shared/components/stat-card/stat-card.component';

@Component({
  selector: 'shap-payment-detail',
  standalone: true,
  imports: [CommonModule, SimplePageComponent, StatCardComponent],
  templateUrl: './payment-detail.component.html',
  styleUrl: './payment-detail.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PaymentDetailComponent {}
