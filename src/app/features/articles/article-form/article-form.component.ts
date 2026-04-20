import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';
import { ImageUploadComponent } from '../../../shared/components/image-upload/image-upload.component';
import { MapPickerComponent } from '../../../shared/components/map-picker/map-picker.component';

@Component({
  selector: 'shap-article-form',
  standalone: true,
  imports: [CommonModule, SimplePageComponent, ImageUploadComponent, MapPickerComponent],
  templateUrl: './article-form.component.html',
  styleUrl: './article-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ArticleFormComponent {
  readonly step = signal(1);
}
