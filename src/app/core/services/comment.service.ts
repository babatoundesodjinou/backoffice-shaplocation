import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';

import { environment } from '../../../environments/environment';
import { PaginatedResponse } from '../models';
import { buildParams, emptyPage } from './service-helpers';

export interface Comment {
  id: number;
  author: string;
  article: string;
  note: number;
  status: string;
  reason?: string;
}

@Injectable({ providedIn: 'root' })
export class CommentService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/articles-comments`;

  getAll(filters?: Record<string, unknown>): Observable<PaginatedResponse<Comment>> {
    return this.http.get<PaginatedResponse<Comment>>(this.base, { params: buildParams(filters) }).pipe(
      catchError(() => of(emptyPage<Comment>()))
    );
  }

  approve(id: string | number): Observable<Comment> {
    return this.http.patch<Comment>(`${this.base}/${id}/approve`, {});
  }

  reject(id: string | number, reason: string): Observable<Comment> {
    return this.http.patch<Comment>(`${this.base}/${id}/reject`, { reason });
  }

  delete(id: string | number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
