import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface DetailCardItem {
  label: string;
  value: string;
}

@Component({
  selector: 'app-detail-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detail-card.component.html',
  styleUrl: './detail-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DetailCardComponent {
  @Input() title = '';
  @Input() description = '';
  @Input() items: DetailCardItem[] = [];
}
