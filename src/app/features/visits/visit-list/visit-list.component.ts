import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';

@Component({
  selector: 'shap-visit-list',
  standalone: true,
  imports: [CommonModule, SimplePageComponent, DataTableComponent],
  templateUrl: './visit-list.component.html',
  styleUrl: './visit-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VisitListComponent {
  readonly visits = [
    { article: 'Villa moderne', client: 'Awa', agent: 'Paul', date: '2026-04-20', status: 'Planifié' },
    { article: 'Appartement centre', client: 'Moussa', agent: 'Paul', date: '2026-04-21', status: 'Confirmé' }
  ];
}
