import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';

@Component({
  selector: 'shap-comment-list',
  standalone: true,
  imports: [CommonModule, SimplePageComponent, DataTableComponent],
  templateUrl: './comment-list.component.html',
  styleUrl: './comment-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CommentListComponent {
  readonly comments = [
    { author: 'Awa', article: 'Villa moderne', note: 5, status: 'Pending', createdAt: '2026-04-20' },
    { author: 'Moussa', article: 'Appartement centre', note: 4, status: 'Approuvé', createdAt: '2026-04-19' }
  ];
}
