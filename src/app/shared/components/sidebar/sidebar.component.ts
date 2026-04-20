import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

interface NavItem {
  label: string;
  path: string;
  icon: string;
  adminOnly?: boolean;
  exact?: boolean;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, LucideAngularModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SidebarComponent {
  @Input() open = true;
  @Input() isAdmin = false;
  @Input() unreadContacts = 0;
  @Input() pendingComments = 0;
  @Input() userName = 'Utilisateur';
  @Input() userRole = 'Backoffice';

  readonly groups: NavGroup[] = [
    {
      title: 'Biens & Annonces',
      items: [
        { label: 'Tableau de bord', path: '/backoffice', icon: 'layout-dashboard', exact: true },
        { label: 'Articles/Biens', path: '/backoffice/articles', icon: 'building-2' },
        { label: 'Visites', path: '/backoffice/visits', icon: 'calendar-check' },
        { label: 'Commentaires', path: '/backoffice/comments', icon: 'message-square' }
      ]
    },
    {
      title: 'Entreprises',
      items: [
        { label: 'Entreprises', path: '/backoffice/companies', icon: 'briefcase' },
        { label: 'Abonnements', path: '/backoffice/subscriptions', icon: 'credit-card' },
        { label: 'Paiements', path: '/backoffice/payments', icon: 'banknote' }
      ]
    },
    {
      title: 'Communication',
      items: [
        { label: 'Contacts', path: '/backoffice/contacts', icon: 'mail' },
        { label: 'FAQs', path: '/backoffice/faqs', icon: 'circle-question-mark' },
        { label: 'Rapports', path: '/backoffice/reports', icon: 'chart-column-big' }
      ]
    },
    {
      title: 'Administration',
      items: [
        { label: 'Utilisateurs', path: '/backoffice/users', icon: 'users', adminOnly: true },
        { label: 'Categories', path: '/backoffice/categories', icon: 'tag', adminOnly: true },
        { label: 'Equipements', path: '/backoffice/features-config', icon: 'settings-2', adminOnly: true },
        { label: 'Localisation', path: '/backoffice/locations', icon: 'map-pin', adminOnly: true }
      ]
    }
  ];

  visibleItems(group: NavGroup): NavItem[] {
    return group.items.filter((item) => !item.adminOnly || this.isAdmin);
  }

  badgeFor(item: NavItem): string | number | null {
    if (item.path === '/backoffice/contacts') {
      return this.unreadContacts || null;
    }

    if (item.path === '/backoffice/comments') {
      return this.pendingComments || null;
    }

    return null;
  }
}
