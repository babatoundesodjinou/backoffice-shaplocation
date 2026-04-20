import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-form-modal-shell',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './form-modal-shell.component.html',
  styleUrl: './form-modal-shell.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FormModalShellComponent {
  @Input() open = false;
  @Input() title = '';
  @Input() description = '';
  @Input() icon = 'pencil';
  @Output() close = new EventEmitter<void>();
}
