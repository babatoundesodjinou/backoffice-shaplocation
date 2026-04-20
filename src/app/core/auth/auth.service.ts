import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, defer, finalize, map, shareReplay, tap, throwError } from 'rxjs';

import { environment } from '../../../environments/environment';
import { AuthTokens, AuthUser, LoginRequest, LoginResponse } from '../models/auth.models';

const TOKEN_KEY = environment.tokenKey;
const REFRESH_KEY = environment.refreshTokenKey;
const USER_KEY = environment.userKey;

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly currentUser = signal<AuthUser | null>(null);
  private readonly accessToken = signal<string | null>(null);
  private readonly refreshTokenValue = signal<string | null>(null);
  private refreshInFlight$: Observable<string> | null = null;

  readonly user = this.currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this.currentUser() !== null && !!this.accessToken());
  readonly isAdmin = computed(() => {
    const role = this.currentUser()?.role ?? '';
    return ['ROLE_ADMIN', 'ROLE_SUPER_ADMIN'].includes(role);
  });

  initFromStorage(): void {
    const rawUser = localStorage.getItem(USER_KEY);
    const token = localStorage.getItem(TOKEN_KEY);
    const refreshToken = localStorage.getItem(REFRESH_KEY);

    if (!rawUser || !token) {
      this.clearSession();
      return;
    }

    try {
      this.currentUser.set(JSON.parse(rawUser) as AuthUser);
      this.accessToken.set(token);
      this.refreshTokenValue.set(refreshToken);
    } catch {
      this.clearSession();
    }
  }

  login(payload: LoginRequest): Observable<LoginResponse> {
    return this.http.post<unknown>(`${environment.apiUrl}/auth/login`, payload).pipe(
      map((response) => this.normalizeLoginResponse(response)),
      tap((response) => this.setSession(response.user, response.tokens))
    );
  }

  logout(): void {
    this.clearSession();
    void this.router.navigate(['/login']);
  }

  refreshToken(): Observable<string> {
    if (this.refreshInFlight$) {
      return this.refreshInFlight$;
    }

    const refreshToken = this.refreshTokenValue();
    if (!refreshToken) {
      return throwError(() => new Error('Refresh token missing'));
    }

    this.refreshInFlight$ = defer(() => this.http.post<unknown>(
      `${environment.apiUrl}/auth/refresh`,
      { refreshToken }
    )).pipe(
      map((response) => this.normalizeRefreshToken(response)),
      tap((accessToken) => {
        this.accessToken.set(accessToken);
        localStorage.setItem(TOKEN_KEY, accessToken);
      }),
      finalize(() => {
        this.refreshInFlight$ = null;
      }),
      shareReplay({ bufferSize: 1, refCount: false })
    );

    return this.refreshInFlight$;
  }

  hasRole(roles: string[]): boolean {
    const role = this.currentUser()?.role;
    return !!role && roles.includes(role);
  }

  getToken(): string | null {
    return this.accessToken();
  }

  private setSession(user: AuthUser, tokens: AuthTokens): void {
    this.currentUser.set(user);
    this.accessToken.set(tokens.accessToken);
    this.refreshTokenValue.set(tokens.refreshToken || null);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    localStorage.setItem(TOKEN_KEY, tokens.accessToken);
    if (tokens.refreshToken) {
      localStorage.setItem(REFRESH_KEY, tokens.refreshToken);
    }
  }

  private clearSession(): void {
    this.currentUser.set(null);
    this.accessToken.set(null);
    this.refreshTokenValue.set(null);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);
  }

  private normalizeLoginResponse(response: unknown): LoginResponse {
    const source = this.asRecord(response);
    const data = this.asRecord(source?.['data']) ?? source;
    const user = this.asRecord(data?.['user']);
    const tokens = this.asRecord(data?.['tokens']);
    const fallbackName = [this.asString(user?.['firstName']), this.asString(user?.['lastName'])]
      .filter(Boolean)
      .join(' ');
    const resolvedName =
      this.asString(user?.['name']) ??
      this.asString(user?.['fullName']) ??
      (fallbackName || 'Utilisateur');

    const accessToken =
      this.asString(tokens?.['accessToken']) ??
      this.asString(tokens?.['token']) ??
      this.asString(data?.['accessToken']) ??
      this.asString(data?.['token']);

    const refreshToken =
      this.asString(tokens?.['refreshToken']) ??
      this.asString(data?.['refreshToken']) ??
      '';

    if (!user || !accessToken) {
      throw new Error('Invalid login response');
    }

    return {
      user: {
        id: Number(user['id'] ?? 0),
        name: resolvedName,
        email: this.asString(user['email']) ?? '',
        role: this.asString(user['role']) ?? this.asString(user['userRole']) ?? 'ROLE_USER',
        avatarUrl: this.asString(user['avatarUrl']) ?? this.asString(user['avatar']) ?? null,
        isActive: Boolean(user['isActive'] ?? true)
      },
      tokens: {
        accessToken,
        refreshToken
      }
    };
  }

  private normalizeRefreshToken(response: unknown): string {
    const source = this.asRecord(response);
    const data = this.asRecord(source?.['data']) ?? source;
    const token = this.asString(data?.['accessToken']) ?? this.asString(data?.['token']);

    if (!token) {
      throw new Error('Invalid refresh response');
    }

    return token;
  }

  private asRecord(value: unknown): Record<string, unknown> | null {
    return typeof value === 'object' && value !== null ? value as Record<string, unknown> : null;
  }

  private asString(value: unknown): string | null {
    return typeof value === 'string' && value.trim().length > 0 ? value : null;
  }
}
