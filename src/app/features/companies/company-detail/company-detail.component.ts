import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';
import { StatCardComponent } from '../../../shared/components/stat-card/stat-card.component';
import { DetailCardComponent } from '../../../shared/components/detail-card/detail-card.component';

@Component({
  selector: 'shap-company-detail',
  standalone: true,
  imports: [CommonModule, SimplePageComponent, StatCardComponent, DetailCardComponent],
  templateUrl: './company-detail.component.html',
  styleUrl: './company-detail.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CompanyDetailComponent {
  readonly details = [
    { label: 'Nom', value: 'Shap Immo' },
    { label: 'Email', value: 'contact@shapimmo.com' },
    { label: 'Telephone', value: '+229 01 90 00 00 00' },
    { label: 'Statut', value: 'Actif' }
  ];
}
