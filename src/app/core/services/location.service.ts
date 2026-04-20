import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, shareReplay } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Arrondissement, Commune, Country, Department, Neighborhood } from '../models';

@Injectable({ providedIn: 'root' })
export class LocationService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/locations`;

  readonly countries$ = this.http.get<Country[]>(`${this.base}/countries`).pipe(
    catchError(() => of([])),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  readonly departments$ = this.http.get<Department[]>(`${this.base}/departments`).pipe(
    catchError(() => of([])),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  readonly communes$ = this.http.get<Commune[]>(`${this.base}/communes`).pipe(
    catchError(() => of([])),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  readonly arrondissements$ = this.http.get<Arrondissement[]>(`${this.base}/arrondissements`).pipe(
    catchError(() => of([])),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  readonly neighborhoods$ = this.http.get<Neighborhood[]>(`${this.base}/neighborhoods`).pipe(
    catchError(() => of([])),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  createCountry(payload: Partial<Country>): Observable<Country> {
    return this.http.post<Country>(`${this.base}/countries`, payload);
  }

  createDepartment(payload: Partial<Department>): Observable<Department> {
    return this.http.post<Department>(`${this.base}/departments`, payload);
  }

  createCommune(payload: Partial<Commune>): Observable<Commune> {
    return this.http.post<Commune>(`${this.base}/communes`, payload);
  }

  createArrondissement(payload: Partial<Arrondissement>): Observable<Arrondissement> {
    return this.http.post<Arrondissement>(`${this.base}/arrondissements`, payload);
  }

  createNeighborhood(payload: Partial<Neighborhood>): Observable<Neighborhood> {
    return this.http.post<Neighborhood>(`${this.base}/neighborhoods`, payload);
  }
}
