import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';

import { environment } from '../../../environments/environment';
import { PaginatedResponse, Payment } from '../models';
import { buildParams, emptyPage } from './service-helpers';

@Injectable({ providedIn: 'root' })
export class PaymentService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/payments`;

  getAll(filters?: Record<string, unknown>): Observable<PaginatedResponse<Payment>> {
    return this.http.get<PaginatedResponse<Payment>>(this.base, { params: buildParams(filters) }).pipe(
      catchError(() => of(emptyPage<Payment>()))
    );
  }

  getById(id: string | number): Observable<Payment> {
    return this.http.get<Payment>(`${this.base}/${id}`).pipe(
      catchError(() => of({ id: Number(id), amount: 0, status: 'unknown' }))
    );
  }

  markPaid(id: string | number): Observable<Payment> {
    return this.http.patch<Payment>(`${this.base}/${id}/paid`, {});
  }

  refund(id: string | number): Observable<Payment> {
    return this.http.patch<Payment>(`${this.base}/${id}/refund`, {});
  }
}
