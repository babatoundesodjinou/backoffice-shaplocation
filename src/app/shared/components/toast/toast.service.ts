import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  id: number;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly toasts = signal<ToastMessage[]>([]);
  private nextId = 1;

  success(message: string): void {
    this.push('success', message);
  }

  error(message: string): void {
    this.push('error', message);
  }

  warning(message: string): void {
    this.push('warning', message);
  }

  info(message: string): void {
    this.push('info', message);
  }

  remove(id: number): void {
    this.toasts.update((items) => items.filter((toast) => toast.id !== id));
  }

  private push(type: ToastMessage['type'], message: string): void {
    const id = this.nextId++;
    this.toasts.update((items) => [{ id, type, message }, ...items].slice(0, 5));
    window.setTimeout(() => this.remove(id), 4000);
  }
}
