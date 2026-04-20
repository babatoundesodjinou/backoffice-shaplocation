import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-form-page-shell',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './form-page-shell.component.html',
  styleUrl: './form-page-shell.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FormPageShellComponent {
  @Input() title = '';
  @Input() description = '';
  @Input() eyebrow = '';
  @Input() icon = 'pencil';
  @Input() hasAside = false;
}
