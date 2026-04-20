import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';

import { environment } from '../../../environments/environment';
import { PaginatedResponse, User, UserFilters } from '../models';
import { buildParams, emptyPage } from './service-helpers';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/users`;

  getAll(filters?: UserFilters): Observable<PaginatedResponse<User>> {
    return this.http.get<PaginatedResponse<User>>(this.base, { params: buildParams(filters) }).pipe(
      catchError(() => of(emptyPage<User>()))
    );
  }

  getById(id: string | number): Observable<User> {
    return this.http.get<User>(`${this.base}/${id}`).pipe(
      catchError(() => of({ id: Number(id), name: 'User', email: 'user@shaplocation.com', role: 'ROLE_USER' }))
    );
  }

  update(id: string | number, payload: Partial<User>): Observable<User> {
    return this.http.put<User>(`${this.base}/${id}`, payload);
  }

  setStatus(id: string | number, status: 'active' | 'inactive'): Observable<User> {
    return this.http.patch<User>(`${this.base}/${id}/status`, { status });
  }

  updateRole(id: string | number, role: string): Observable<User> {
    return this.http.patch<User>(`${this.base}/${id}/role`, { role });
  }
}
