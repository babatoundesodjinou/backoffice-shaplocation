import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';

import { environment } from '../../../environments/environment';
import { PaginatedResponse, Visit } from '../models';
import { buildParams, emptyPage } from './service-helpers';

@Injectable({ providedIn: 'root' })
export class VisitService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/articles-visits`;

  getAll(filters?: Record<string, unknown>): Observable<PaginatedResponse<Visit>> {
    return this.http.get<PaginatedResponse<Visit>>(this.base, { params: buildParams(filters) }).pipe(
      catchError(() => of(emptyPage<Visit>()))
    );
  }

  schedule(payload: Partial<Visit>): Observable<Visit> {
    return this.http.post<Visit>(this.base, payload);
  }

  changeStatus(id: string | number, status: string): Observable<Visit> {
    return this.http.patch<Visit>(`${this.base}/${id}/status`, { status });
  }
}
