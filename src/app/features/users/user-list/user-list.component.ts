import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';

@Component({
  selector: 'shap-user-list',
  standalone: true,
  imports: [CommonModule, SimplePageComponent, DataTableComponent],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserListComponent {
  readonly users = [
    { name: 'Admin One', email: 'admin@shaplocation.com', role: 'ROLE_SUPER_ADMIN', status: 'Actif' },
    { name: 'Agent Two', email: 'agent@shaplocation.com', role: 'ROLE_USER', status: 'Inactif' }
  ];
}
