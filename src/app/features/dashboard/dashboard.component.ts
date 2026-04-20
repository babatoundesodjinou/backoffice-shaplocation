import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SimplePageComponent } from '../../shared/components/simple-page/simple-page.component';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import { DataTableComponent } from '../../shared/components/data-table/data-table.component';

@Component({
  selector: 'shap-dashboard',
  standalone: true,
  imports: [CommonModule, SimplePageComponent, StatCardComponent, DataTableComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent {
  readonly stats = [
    { title: 'Articles', value: 124, color: 'brand', icon: 'building-2' },
    { title: 'Companies', value: 18, color: 'accent', icon: 'briefcase' },
    { title: 'Visites du jour', value: 9, color: 'success', icon: 'calendar-check' },
    { title: 'Contacts non traites', value: 3, color: 'danger', icon: 'mail' }
  ];

  readonly recentArticles = [
    { title: 'Villa moderne a Cotonou', status: 'Publie', price: 120000, type: 'rent' },
    { title: 'Appartement centre-ville', status: 'En attente', price: 85000, type: 'sale' }
  ];
}
