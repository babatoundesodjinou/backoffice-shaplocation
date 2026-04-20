import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

import { ToastService } from '../../../shared/components/toast/toast.service';

@Component({
  selector: 'shap-verify-email',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  templateUrl: './verify-email.component.html',
  styleUrl: './verify-email.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VerifyEmailComponent {
  private readonly toast = inject(ToastService);
  readonly loading = signal(false);

  resend(): void {
    if (this.loading()) {
      return;
    }

    this.loading.set(true);
    window.setTimeout(() => {
      this.loading.set(false);
      this.toast.success('Un nouveau lien de verification a ete envoye.');
    }, 650);
  }
}
