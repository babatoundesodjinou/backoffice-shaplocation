import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';

@Component({
  selector: 'shap-feature-list',
  standalone: true,
  imports: [CommonModule, SimplePageComponent, DataTableComponent],
  templateUrl: './feature-list.component.html',
  styleUrl: './feature-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FeatureListComponent {
  readonly features = [
    { name: 'Climatisation', group: 'Confort', unit: '' },
    { name: 'Caméra', group: 'Sécurité', unit: '' }
  ];
}
