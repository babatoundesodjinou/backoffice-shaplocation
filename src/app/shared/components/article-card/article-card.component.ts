import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

import { Article } from '../../../core/models/article.models';
import { BadgeComponent } from '../badge/badge.component';
import { SurfacePipe } from '../../pipes/surface.pipe';
import { XofPipe } from '../../pipes/xof.pipe';

@Component({
  selector: 'app-article-card',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, BadgeComponent, SurfacePipe, XofPipe],
  templateUrl: './article-card.component.html',
  styleUrl: './article-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ArticleCardComponent {
  @Input({ required: true }) article!: Article;
  @Output() action = new EventEmitter<{ action: string; article: Article }>();
}
