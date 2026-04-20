import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Contact, PaginatedResponse } from '../models';
import { buildParams, emptyPage } from './service-helpers';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/contacts`;

  getAll(filters?: Record<string, unknown>): Observable<PaginatedResponse<Contact>> {
    return this.http.get<PaginatedResponse<Contact>>(this.base, { params: buildParams(filters) }).pipe(
      catchError(() => of(emptyPage<Contact>()))
    );
  }

  markAsProcessed(id: string | number): Observable<Contact> {
    return this.http.patch<Contact>(`${this.base}/${id}/processed`, {});
  }

  markAsRead(id: string | number): Observable<Contact> {
    return this.http.patch<Contact>(`${this.base}/${id}/read`, {});
  }

  delete(id: string | number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
