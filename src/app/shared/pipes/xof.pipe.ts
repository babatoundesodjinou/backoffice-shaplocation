import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'xof', standalone: true })
export class XofPipe implements PipeTransform {
  transform(value: number | null | undefined, compact = false): string {
    if (value == null) {
      return '—';
    }

    if (compact && value >= 1_000_000) {
      return `${(value / 1_000_000).toFixed(1)} M FCFA`;
    }

    return new Intl.NumberFormat('fr-BJ', {
      style: 'currency',
      currency: 'XOF',
      minimumFractionDigits: 0
    }).format(value);
  }
}
