import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, shareReplay } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Faq, PaginatedResponse } from '../models';
import { buildParams, emptyPage } from './service-helpers';

@Injectable({ providedIn: 'root' })
export class FaqService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/faqs`;

  readonly faqs$ = this.http.get<Faq[]>(this.base).pipe(
    catchError(() => of([])),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  getAll(filters?: Record<string, unknown>): Observable<PaginatedResponse<Faq>> {
    return this.http.get<PaginatedResponse<Faq>>(this.base, { params: buildParams(filters) }).pipe(
      catchError(() => of(emptyPage<Faq>()))
    );
  }

  create(payload: Partial<Faq>): Observable<Faq> {
    return this.http.post<Faq>(this.base, payload);
  }

  update(id: string | number, payload: Partial<Faq>): Observable<Faq> {
    return this.http.put<Faq>(`${this.base}/${id}`, payload);
  }

  delete(id: string | number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
