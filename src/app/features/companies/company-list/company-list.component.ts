import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

import { ToastService } from '../../../shared/components/toast/toast.service';
import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { ConfirmModalComponent } from '../../../shared/components/confirm-modal/confirm-modal.component';
import { FormModalShellComponent } from '../../../shared/components/form-modal-shell/form-modal-shell.component';

interface CompanyRecord {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: string;
  articles: number;
}

@Component({
  selector: 'shap-company-list',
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
  templateUrl: './company-list.component.html',
  styleUrl: './company-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CompanyListComponent {
  private readonly fb = inject(FormBuilder);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  readonly companies = signal<CompanyRecord[]>([
    { id: 1, name: 'Shap Immo', email: 'contact@shapimmo.com', phone: '+229 01 90 00 00 00', status: 'Actif', articles: 12 },
    { id: 2, name: 'Benin Homes', email: 'hello@beninhomes.com', phone: '+229 01 91 00 00 00', status: 'En attente', articles: 4 }
  ]);
  readonly modalOpen = signal(false);
  readonly editingId = signal<number | null>(null);
  readonly deleteCandidate = signal<CompanyRecord | null>(null);
  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.minLength(8)]],
    status: ['Actif', Validators.required]
  });

  openCreateModal(): void {
    this.editingId.set(null);
    this.form.reset({
      name: '',
      email: '',
      phone: '',
      status: 'Actif'
    });
    this.modalOpen.set(true);
  }

  openEditModal(company: CompanyRecord): void {
    this.editingId.set(company.id);
    this.form.reset({
      name: company.name,
      email: company.email,
      phone: company.phone,
      status: company.status
    });
    this.modalOpen.set(true);
  }

  closeModal(): void {
    this.modalOpen.set(false);
  }

  handleRowAction(event: { action: string; row: unknown }): void {
    const company = event.row as CompanyRecord;
    if (event.action === 'view') {
      void this.router.navigate(['/backoffice/companies', company.id]);
      return;
    }

    if (event.action === 'edit') {
      this.openEditModal(company);
      return;
    }

    if (event.action === 'delete') {
      this.deleteCandidate.set(company);
    }
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.warning('Verifiez les informations de l entreprise.');
      return;
    }

    const value = this.form.getRawValue();
    const currentId = this.editingId();
    if (currentId) {
      this.companies.update((items) => items.map((item) => item.id === currentId ? { ...item, ...value } : item));
      this.toast.success('Entreprise mise a jour.');
    } else {
      this.companies.update((items) => [{
        id: Date.now(),
        articles: 0,
        ...value
      }, ...items]);
      this.toast.success('Entreprise ajoutee.');
    }

    this.closeModal();
  }

  confirmDelete(): void {
    const candidate = this.deleteCandidate();
    if (!candidate) {
      return;
    }

    this.companies.update((items) => items.filter((item) => item.id !== candidate.id));
    this.deleteCandidate.set(null);
    this.toast.success('Entreprise supprimee.');
  }
}
