import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';

import { environment } from '../../../environments/environment';
import { PaginatedResponse, Subscription } from '../models';
import { buildParams, emptyPage } from './service-helpers';

@Injectable({ providedIn: 'root' })
export class SubscriptionService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/subscriptions`;

  getAll(filters?: Record<string, unknown>): Observable<PaginatedResponse<Subscription>> {
    return this.http.get<PaginatedResponse<Subscription>>(this.base, { params: buildParams(filters) }).pipe(
      catchError(() => of(emptyPage<Subscription>()))
    );
  }

  getById(id: string | number): Observable<Subscription> {
    return this.http.get<Subscription>(`${this.base}/${id}`).pipe(
      catchError(() => of({ id: Number(id), planName: 'Starter', amount: 0 }))
    );
  }

  renew(id: string | number): Observable<Subscription> {
    return this.http.patch<Subscription>(`${this.base}/${id}/renew`, {});
  }
}
