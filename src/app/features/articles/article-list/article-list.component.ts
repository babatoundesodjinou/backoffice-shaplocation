import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';
import { ArticleCardComponent } from '../../../shared/components/article-card/article-card.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { Article } from '../../../core/models/article.models';

@Component({
  selector: 'shap-article-list',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, SimplePageComponent, ArticleCardComponent, DataTableComponent],
  templateUrl: './article-list.component.html',
  styleUrl: './article-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ArticleListComponent {
  readonly viewMode = signal<'grid' | 'list'>('grid');
  readonly currentPage = signal(1);
  readonly pageSize = 6;
  readonly articles: Article[] = [
    { id: 1, title: 'Villa moderne a Cotonou', status: 'Publie', price: 120000, surface: 140, type: 'rent', images: [] },
    { id: 2, title: 'Appartement centre-ville', status: 'Brouillon', price: 85000, surface: 90, type: 'sale', images: [] },
    { id: 3, title: 'Residence familiale a Calavi', status: 'Publie', price: 175000, surface: 220, type: 'sale', images: [] },
    { id: 4, title: 'Studio meuble proche aeroport', status: 'Revision', price: 65000, surface: 55, type: 'rent', images: [] },
    { id: 5, title: 'Parcelle premium a Porto-Novo', status: 'Publie', price: 210000, surface: 300, type: 'sale', images: [] },
    { id: 6, title: 'Loft lumineux a Akpakpa', status: 'Brouillon', price: 98000, surface: 110, type: 'rent', images: [] },
    { id: 7, title: 'Maison duplex avec piscine', status: 'Publie', price: 250000, surface: 260, type: 'sale', images: [] }
  ];

  readonly totalPages = computed(() => Math.max(1, Math.ceil(this.articles.length / this.pageSize)));
  readonly pagedArticles = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.articles.slice(start, start + this.pageSize);
  });

  setViewMode(mode: 'grid' | 'list'): void {
    this.viewMode.set(mode);
    this.currentPage.set(1);
  }

  goToPage(page: number): void {
    const next = Math.max(1, Math.min(this.totalPages(), page));
    this.currentPage.set(next);
  }
}
