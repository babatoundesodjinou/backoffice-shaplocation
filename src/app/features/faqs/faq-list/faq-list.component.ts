import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';

@Component({
  selector: 'shap-faq-list',
  standalone: true,
  imports: [CommonModule, SimplePageComponent, DataTableComponent],
  templateUrl: './faq-list.component.html',
  styleUrl: './faq-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FaqListComponent {
  readonly faqs = [
    { question: 'Comment publier un bien ?', category: 'Articles', status: 'Actif', order: 1 },
    { question: 'Comment activer un abonnement ?', category: 'Abonnements', status: 'Actif', order: 2 }
  ];
}
