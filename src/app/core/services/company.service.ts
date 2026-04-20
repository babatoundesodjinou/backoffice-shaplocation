import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Company, CompanyFeature, CreateCompanyDto, PaginatedResponse } from '../models';
import { buildParams, emptyPage } from './service-helpers';

@Injectable({ providedIn: 'root' })
export class CompanyService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/companies`;

  getAll(filters?: Record<string, unknown>): Observable<PaginatedResponse<Company>> {
    return this.http.get<PaginatedResponse<Company>>(this.base, { params: buildParams(filters) }).pipe(
      catchError(() => of(emptyPage<Company>()))
    );
  }

  getById(id: string | number): Observable<Company> {
    return this.http.get<Company>(`${this.base}/${id}`).pipe(
      catchError(() => of({ id: Number(id), name: 'Company' }))
    );
  }

  create(payload: CreateCompanyDto): Observable<Company> {
    return this.http.post<Company>(this.base, payload);
  }

  update(id: string | number, payload: Partial<CreateCompanyDto>): Observable<Company> {
    return this.http.put<Company>(`${this.base}/${id}`, payload);
  }

  delete(id: string | number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }

  getFeatures(id: string | number): Observable<CompanyFeature[]> {
    return this.http.get<CompanyFeature[]>(`${this.base}/${id}/features`).pipe(
      catchError(() => of([]))
    );
  }

  updateFeatures(id: string | number, featureIds: number[]): Observable<void> {
    return this.http.put<void>(`${this.base}/${id}/features`, { featureIds });
  }
}
