import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, shareReplay } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Category, PaginatedResponse } from '../models';
import { buildParams, emptyPage } from './service-helpers';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/categories`;

  readonly categories$ = this.http.get<Category[]>(this.base).pipe(
    catchError(() => of([])),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  getAll(filters?: Record<string, unknown>): Observable<PaginatedResponse<Category>> {
    return this.http.get<PaginatedResponse<Category>>(this.base, { params: buildParams(filters) }).pipe(
      catchError(() => of(emptyPage<Category>()))
    );
  }

  getById(id: string | number): Observable<Category> {
    return this.http.get<Category>(`${this.base}/${id}`).pipe(
      catchError(() => of({ id: Number(id), name: 'Catégorie' }))
    );
  }

  create(payload: Partial<Category>): Observable<Category> {
    return this.http.post<Category>(this.base, payload);
  }

  update(id: string | number, payload: Partial<Category>): Observable<Category> {
    return this.http.put<Category>(`${this.base}/${id}`, payload);
  }

  delete(id: string | number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
