import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

import { ToastService } from '../../../shared/components/toast/toast.service';
import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';
import { FormPageShellComponent } from '../../../shared/components/form-page-shell/form-page-shell.component';
import { DetailCardComponent } from '../../../shared/components/detail-card/detail-card.component';

@Component({
  selector: 'shap-category-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, LucideAngularModule, SimplePageComponent, FormPageShellComponent, DetailCardComponent],
  templateUrl: './category-form.component.html',
  styleUrl: './category-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CategoryFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  readonly isEdit = this.router.url.includes('/edit');
  readonly form = this.fb.nonNullable.group({
    name: [this.isEdit ? 'Villas' : '', [Validators.required, Validators.minLength(2)]],
    status: [this.isEdit ? 'Actif' : 'Actif', Validators.required],
    icon: [this.isEdit ? 'building-2' : 'tag', Validators.required],
    description: [this.isEdit ? 'Biens haut de gamme et residences familiales.' : '']
  });

  readonly previewItems = [
    { label: 'Mode', value: this.isEdit ? 'Modification' : 'Creation' },
    { label: 'Zone', value: 'Administration' },
    { label: 'Usage', value: 'Organisation des biens et filtres de recherche' }
  ];

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.warning('Le formulaire doit etre complete avant enregistrement.');
      return;
    }

    this.toast.success(this.isEdit ? 'Categorie modifiee.' : 'Categorie creee.');
  }
}
