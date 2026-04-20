import { ChangeDetectionStrategy, Component, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

import { AuthService } from '../../core/auth/auth.service';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { TopbarComponent } from '../../shared/components/topbar/topbar.component';

@Component({
  selector: 'shap-dashboard-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent, TopbarComponent],
  templateUrl: './dashboard-layout.component.html',
  styleUrl: './dashboard-layout.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardLayoutComponent {
  private readonly auth = inject(AuthService);
  readonly currentUser = this.auth.user;
  readonly isAdmin = this.auth.isAdmin;
  readonly unreadContacts = 3;
  readonly pendingComments = 2;
  sidebarOpen = typeof window !== 'undefined' ? window.innerWidth >= 1025 : true;

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  closeSidebar(): void {
    if (typeof window !== 'undefined' && window.innerWidth < 1025) {
      this.sidebarOpen = false;
    }
  }

  @HostListener('window:resize')
  onResize(): void {
    if (typeof window === 'undefined') {
      return;
    }

    this.sidebarOpen = window.innerWidth >= 1025 ? true : this.sidebarOpen;
  }
}
