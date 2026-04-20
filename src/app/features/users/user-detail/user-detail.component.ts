import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';
import { StatCardComponent } from '../../../shared/components/stat-card/stat-card.component';
import { DetailCardComponent } from '../../../shared/components/detail-card/detail-card.component';

@Component({
  selector: 'shap-user-detail',
  standalone: true,
  imports: [CommonModule, SimplePageComponent, StatCardComponent, DetailCardComponent],
  templateUrl: './user-detail.component.html',
  styleUrl: './user-detail.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserDetailComponent {
  readonly details = [
    { label: 'Nom', value: 'Admin One' },
    { label: 'Email', value: 'admin@shaplocation.com' },
    { label: 'Role', value: 'ROLE_SUPER_ADMIN' },
    { label: 'Statut', value: 'Actif' }
  ];
}
