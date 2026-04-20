import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'surface', standalone: true })
export class SurfacePipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value == null) {
      return '—';
    }

    return `${new Intl.NumberFormat('fr-FR').format(value)} m²`;
  }
}
