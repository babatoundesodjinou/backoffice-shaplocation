import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './badge.component.html',
  styleUrl: './badge.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BadgeComponent {
  @Input() status = '';
  @Input() type = '';

  get tone(): string {
    const value = `${this.type} ${this.status}`.toLowerCase();

    if (/(actif|publi|approuv|compl|termine|completed)/.test(value)) {
      return 'success';
    }
    if (/(attente|cours|planifi|pending|scheduled)/.test(value)) {
      return 'warning';
    }
    if (/(annul|rejet|archiv|supprim|cancel|reject|deleted)/.test(value)) {
      return 'danger';
    }
    if (/(brouillon|inactif|draft|inactive)/.test(value)) {
      return 'neutral';
    }
    if (/(reserv|sign|booked|signed)/.test(value)) {
      return 'brand';
    }

    return 'neutral';
  }
}
