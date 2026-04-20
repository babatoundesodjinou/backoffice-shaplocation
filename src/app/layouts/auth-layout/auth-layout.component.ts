import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

import { ThemeService } from '../../core/theme/theme.service';

@Component({
  selector: 'shap-auth-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, LucideAngularModule],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AuthLayoutComponent {
  private readonly theme = inject(ThemeService);
  readonly dark = this.theme.dark;

  toggleTheme(): void {
    this.theme.toggle();
  }
}
