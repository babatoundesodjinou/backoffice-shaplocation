import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';

@Component({
  selector: 'shap-feature-group-list',
  standalone: true,
  imports: [CommonModule, SimplePageComponent, DataTableComponent],
  templateUrl: './feature-group-list.component.html',
  styleUrl: './feature-group-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FeatureGroupListComponent {
  readonly groups = [
    { name: 'Confort', icon: '✨', order: 1 },
    { name: 'Sécurité', icon: '🛡️', order: 2 }
  ];
}
