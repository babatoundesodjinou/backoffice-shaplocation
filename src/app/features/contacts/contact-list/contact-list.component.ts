import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';

@Component({
  selector: 'shap-contact-list',
  standalone: true,
  imports: [CommonModule, SimplePageComponent, DataTableComponent],
  templateUrl: './contact-list.component.html',
  styleUrl: './contact-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactListComponent {
  readonly contacts = [
    { name: 'Awa', email: 'awa@example.com', phone: '90 00 00 00', subject: 'Info bien', status: 'new', createdAt: '2026-04-20' },
    { name: 'Moussa', email: 'moussa@example.com', phone: '91 11 11 11', subject: 'Visite', status: 'processed', createdAt: '2026-04-19' }
  ];
}
