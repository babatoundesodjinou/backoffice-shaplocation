import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

import { ToastService } from '../../../shared/components/toast/toast.service';
import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { ConfirmModalComponent } from '../../../shared/components/confirm-modal/confirm-modal.component';
import { FormModalShellComponent } from '../../../shared/components/form-modal-shell/form-modal-shell.component';

interface CategoryRecord {
  id: number;
  name: string;
  articlesCount: number;
  status: string;
  icon: string;
  description: string;
}

@Component({
  selector: 'shap-category-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    LucideAngularModule,
    SimplePageComponent,
    DataTableComponent,
    ConfirmModalComponent,
    FormModalShellComponent
  ],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CategoryListComponent {
  private readonly fb = inject(FormBuilder);
  private readonly toast = inject(ToastService);

  readonly categories = signal<CategoryRecord[]>([
    { id: 1, name: 'Villas', icon: 'building-2', articlesCount: 12, status: 'Actif', description: 'Biens haut de gamme et residences familiales.' },
    { id: 2, name: 'Appartements', icon: 'building-2', articlesCount: 34, status: 'Actif', description: 'Appartements urbains et residences meublées.' }
  ]);
  readonly modalOpen = signal(false);
  readonly editingId = signal<number | null>(null);
  readonly deleteCandidate = signal<CategoryRecord | null>(null);
  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    status: ['Actif', Validators.required],
    icon: ['tag', Validators.required],
    description: ['']
  });

  openCreateModal(): void {
    this.editingId.set(null);
    this.form.reset({
      name: '',
      status: 'Actif',
      icon: 'tag',
      description: ''
    });
    this.modalOpen.set(true);
  }

  openEditModal(category: CategoryRecord): void {
    this.editingId.set(category.id);
    this.form.reset({
      name: category.name,
      status: category.status,
      icon: category.icon,
      description: category.description
    });
    this.modalOpen.set(true);
  }

  closeModal(): void {
    this.modalOpen.set(false);
  }

  handleRowAction(event: { action: string; row: unknown }): void {
    const category = event.row as CategoryRecord;
    if (event.action === 'edit' || event.action === 'view') {
      this.openEditModal(category);
      return;
    }

    if (event.action === 'delete') {
      this.deleteCandidate.set(category);
    }
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.warning('Completez les champs requis avant de continuer.');
      return;
    }

    const value = this.form.getRawValue();
    const currentId = this.editingId();
    if (currentId) {
      this.categories.update((items) => items.map((item) => item.id === currentId ? {
        ...item,
        ...value
      } : item));
      this.toast.success('Categorie mise a jour.');
    } else {
      this.categories.update((items) => [{
        id: Date.now(),
        articlesCount: 0,
        ...value
      }, ...items]);
      this.toast.success('Categorie creee.');
    }

    this.closeModal();
  }

  confirmDelete(): void {
    const candidate = this.deleteCandidate();
    if (!candidate) {
      return;
    }

    this.categories.update((items) => items.filter((item) => item.id !== candidate.id));
    this.deleteCandidate.set(null);
    this.toast.success('Categorie supprimee.');
  }
}
