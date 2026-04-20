import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

import { ToastService, ToastMessage } from './toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ToastComponent {
  private readonly toastService = inject(ToastService);
  readonly toasts = this.toastService.toasts;

  remove(id: number): void {
    this.toastService.remove(id);
  }

  iconName(type: ToastMessage['type']): string {
    switch (type) {
      case 'success':
        return 'circle-check-big';
      case 'warning':
        return 'circle-alert';
      case 'error':
        return 'circle-x';
      default:
        return 'shield-check';
    }
  }

  title(type: ToastMessage['type']): string {
    switch (type) {
      case 'success':
        return 'Succes';
      case 'warning':
        return 'Attention';
      case 'error':
        return 'Erreur';
      default:
        return 'Information';
    }
  }
}
