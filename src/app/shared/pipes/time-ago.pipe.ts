import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'timeAgo', standalone: true })
export class TimeAgoPipe implements PipeTransform {
  transform(value: string | Date): string {
    const now = new Date();
    const date = new Date(value);
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (seconds < 60) {
      return 'à l\'instant';
    }
    if (seconds < 3600) {
      return `il y a ${Math.floor(seconds / 60)} min`;
    }
    if (seconds < 86400) {
      return `il y a ${Math.floor(seconds / 3600)} h`;
    }

    return `il y a ${Math.floor(seconds / 86400)} j`;
  }
}
