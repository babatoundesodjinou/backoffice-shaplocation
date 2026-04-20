import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

const THEME_KEY = 'shap_theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  readonly dark = signal(false);

  initFromStorage(): void {
    const stored = this.readStoredTheme();
    const prefersDark = typeof window !== 'undefined'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false;

    this.setDark(stored === null ? prefersDark : stored === 'dark');
  }

  toggle(): void {
    this.setDark(!this.dark());
  }

  setDark(value: boolean): void {
    this.dark.set(value);
    this.document.documentElement.classList.toggle('dark', value);
    this.document.documentElement.style.colorScheme = value ? 'dark' : 'light';
    localStorage.setItem(THEME_KEY, value ? 'dark' : 'light');
  }

  private readStoredTheme(): string | null {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch {
      return null;
    }
  }
}
