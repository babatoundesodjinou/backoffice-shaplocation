import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, shareReplay } from 'rxjs';

import { environment } from '../../../environments/environment';
import { FeatureGroup, PaginatedResponse } from '../models';
import { buildParams, emptyPage } from './service-helpers';

@Injectable({ providedIn: 'root' })
export class FeatureGroupService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/features-groups`;

  readonly featureGroups$ = this.http.get<FeatureGroup[]>(this.base).pipe(
    catchError(() => of([])),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  getAll(filters?: Record<string, unknown>): Observable<PaginatedResponse<FeatureGroup>> {
    return this.http.get<PaginatedResponse<FeatureGroup>>(this.base, { params: buildParams(filters) }).pipe(
      catchError(() => of(emptyPage<FeatureGroup>()))
    );
  }

  getById(id: string | number): Observable<FeatureGroup> {
    return this.http.get<FeatureGroup>(`${this.base}/${id}`).pipe(
      catchError(() => of({ id: Number(id), name: 'Groupe' }))
    );
  }

  create(payload: Partial<FeatureGroup>): Observable<FeatureGroup> {
    return this.http.post<FeatureGroup>(this.base, payload);
  }

  update(id: string | number, payload: Partial<FeatureGroup>): Observable<FeatureGroup> {
    return this.http.put<FeatureGroup>(`${this.base}/${id}`, payload);
  }

  delete(id: string | number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
