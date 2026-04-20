import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';

@Component({
  selector: 'shap-location-management',
  standalone: true,
  imports: [CommonModule, SimplePageComponent, DataTableComponent],
  templateUrl: './location-management.component.html',
  styleUrl: './location-management.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LocationManagementComponent {
  readonly tab = signal<'countries' | 'departments' | 'communes' | 'districts' | 'neighborhoods'>('countries');
  readonly rows = [
    { name: 'Bénin', parent: '-', code: 'BJ' },
    { name: 'Atlantique', parent: 'Bénin', code: 'AT' }
  ];
}
