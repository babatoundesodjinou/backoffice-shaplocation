import { ChangeDetectionStrategy, Component, EventEmitter, HostListener, Input, Output, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

import { AuthService } from '../../../core/auth/auth.service';
import { ThemeService } from '../../../core/theme/theme.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TopbarComponent {
  private readonly auth = inject(AuthService);
  private readonly theme = inject(ThemeService);

  @Input() unreadContacts = 0;
  @Input() pendingComments = 0;
  @Output() menuToggle = new EventEmitter<void>();

  readonly currentUser = this.auth.user;
  readonly dark = this.theme.dark;
  readonly userMenuOpen = signal(false);
  readonly roleLabel = computed(() => {
    const role = this.currentUser()?.role ?? '';
    switch (role) {
      case 'ROLE_SUPER_ADMIN':
        return 'Super Admin';
      case 'ROLE_ADMIN':
        return 'Administrateur';
      case 'ROLE_MANAGER':
        return 'Manager';
      default:
        return 'Collaborateur';
    }
  });
  readonly initials = computed(() => {
    const name = this.currentUser()?.name?.trim();
    if (!name) {
      return 'SL';
    }

    return name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');
  });

  toggleUserMenu(): void {
    this.userMenuOpen.update((open) => !open);
  }

  logout(): void {
    this.userMenuOpen.set(false);
    this.auth.logout();
  }

  toggleTheme(): void {
    this.theme.toggle();
  }

  @HostListener('document:click')
  closeUserMenu(): void {
    this.userMenuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  closeOnEscape(): void {
    this.userMenuOpen.set(false);
  }
}
