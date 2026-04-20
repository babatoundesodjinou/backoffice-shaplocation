import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthService } from '../../core/auth/auth.service';
import { SimplePageComponent } from '../../shared/components/simple-page/simple-page.component';
import { DetailCardComponent } from '../../shared/components/detail-card/detail-card.component';

@Component({
  selector: 'shap-profile',
  standalone: true,
  imports: [CommonModule, SimplePageComponent, DetailCardComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProfileComponent {
  private readonly auth = inject(AuthService);
  readonly user = this.auth.user;
  readonly profileItems = computed(() => {
    const user = this.user();
    return [
      { label: 'Nom complet', value: user?.name ?? 'Utilisateur' },
      { label: 'Email', value: user?.email ?? '-' },
      { label: 'Role', value: user?.role ?? '-' },
      { label: 'Statut', value: user?.isActive === false ? 'Inactif' : 'Actif' }
    ];
  });
}
