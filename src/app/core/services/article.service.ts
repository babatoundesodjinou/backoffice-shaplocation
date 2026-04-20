import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Article, ArticleFilters, ArticlePrice, CreateArticleDto, PaginatedResponse } from '../models';
import { buildParams, emptyPage } from './service-helpers';

@Injectable({ providedIn: 'root' })
export class ArticleService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/articles`;

  getAll(filters?: ArticleFilters): Observable<PaginatedResponse<Article>> {
    return this.http.get<PaginatedResponse<Article>>(this.base, { params: buildParams(filters) }).pipe(
      catchError(() => of(emptyPage<Article>()))
    );
  }

  getById(id: string | number): Observable<Article> {
    return this.http.get<Article>(`${this.base}/${id}`).pipe(
      catchError(() => of({ id: Number(id), title: 'Article indisponible' }))
    );
  }

  create(payload: CreateArticleDto): Observable<Article> {
    return this.http.post<Article>(this.base, payload);
  }

  update(id: string | number, payload: Partial<CreateArticleDto>): Observable<Article> {
    return this.http.put<Article>(`${this.base}/${id}`, payload);
  }

  delete(id: string | number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }

  getPrices(id: string | number): Observable<ArticlePrice[]> {
    return this.http.get<ArticlePrice[]>(`${this.base}/${id}/prices`).pipe(
      catchError(() => of([]))
    );
  }

  updateFeatures(id: string | number, featureIds: number[]): Observable<void> {
    return this.http.put<void>(`${this.base}/${id}/features`, { featureIds });
  }
}
