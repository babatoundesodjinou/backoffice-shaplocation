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
  selector: 'shap-company-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, LucideAngularModule, SimplePageComponent, FormPageShellComponent, DetailCardComponent],
  templateUrl: './company-form.component.html',
  styleUrl: './company-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CompanyFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  readonly isEdit = this.router.url.includes('/edit');
  readonly form = this.fb.nonNullable.group({
    name: [this.isEdit ? 'Shap Immo' : '', [Validators.required, Validators.minLength(2)]],
    email: [this.isEdit ? 'contact@shapimmo.com' : '', [Validators.required, Validators.email]],
    phone: [this.isEdit ? '+229 01 90 00 00 00' : '', [Validators.required, Validators.minLength(8)]],
    status: [this.isEdit ? 'Actif' : 'Actif', Validators.required],
    description: [this.isEdit ? 'Agence immobiliere premium specialisee en biens haut de gamme.' : '']
  });

  readonly previewItems = [
    { label: 'Mode', value: this.isEdit ? 'Modification' : 'Creation' },
    { label: 'Parcours', value: 'Formulaire page' },
    { label: 'Objectif', value: 'Onboarding et mise a jour partenaire' }
  ];

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.warning('Merci de verifier les informations de l entreprise.');
      return;
    }

    this.toast.success(this.isEdit ? 'Entreprise mise a jour.' : 'Entreprise creee.');
  }
}
