import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, shareReplay } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Feature, PaginatedResponse } from '../models';
import { buildParams, emptyPage } from './service-helpers';

@Injectable({ providedIn: 'root' })
export class FeatureService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/features`;

  readonly features$ = this.http.get<Feature[]>(this.base).pipe(
    catchError(() => of([])),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  getAll(filters?: Record<string, unknown>): Observable<PaginatedResponse<Feature>> {
    return this.http.get<PaginatedResponse<Feature>>(this.base, { params: buildParams(filters) }).pipe(
      catchError(() => of(emptyPage<Feature>()))
    );
  }

  getById(id: string | number): Observable<Feature> {
    return this.http.get<Feature>(`${this.base}/${id}`).pipe(
      catchError(() => of({ id: Number(id), name: 'Équipement' }))
    );
  }

  create(payload: Partial<Feature>): Observable<Feature> {
    return this.http.post<Feature>(this.base, payload);
  }

  update(id: string | number, payload: Partial<Feature>): Observable<Feature> {
    return this.http.put<Feature>(`${this.base}/${id}`, payload);
  }

  delete(id: string | number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
