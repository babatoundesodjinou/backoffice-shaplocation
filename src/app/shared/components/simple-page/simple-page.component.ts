import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeaderComponent } from '../page-header/page-header.component';

@Component({
  selector: 'app-simple-page',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent],
  templateUrl: './simple-page.component.html',
  styleUrl: './simple-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SimplePageComponent {
  @Input() title = '';
  @Input() description = '';
  @Input() eyebrow = 'ShapLocation';
}
