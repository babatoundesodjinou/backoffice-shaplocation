import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SimplePageComponent } from '../../../shared/components/simple-page/simple-page.component';
import { BadgeComponent } from '../../../shared/components/badge/badge.component';
import { StatCardComponent } from '../../../shared/components/stat-card/stat-card.component';
import { MapPickerComponent } from '../../../shared/components/map-picker/map-picker.component';
import { StarRatingComponent } from '../../../shared/components/star-rating/star-rating.component';
import { XofPipe } from '../../../shared/pipes/xof.pipe';

@Component({
  selector: 'shap-article-detail',
  standalone: true,
  imports: [CommonModule, SimplePageComponent, BadgeComponent, StatCardComponent, MapPickerComponent, StarRatingComponent, XofPipe],
  templateUrl: './article-detail.component.html',
  styleUrl: './article-detail.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ArticleDetailComponent {}
