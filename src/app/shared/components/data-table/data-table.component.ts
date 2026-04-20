import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

import { APP_LUCIDE_ICONS } from '../../lucide-icons';

export interface TableColumn<T = unknown> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
}

export interface SortEvent {
  key: string;
  direction: 'asc' | 'desc';
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DataTableComponent {
  @Input() columns: TableColumn[] = [];
  @Input() data: unknown[] = [];
  @Input() loading = false;
  @Input() totalItems = 0;
  @Input() pageSize = 10;
  @Input() currentPage = 1;
  @Input() emptyLabel = 'Aucune donnee';
  @Output() pageChange = new EventEmitter<number>();
  @Output() sortChange = new EventEmitter<SortEvent>();
  @Output() rowAction = new EventEmitter<{ action: string; row: unknown }>();

  readonly loadingRows = Array.from({ length: 5 });
  private sortState: SortEvent | null = null;

  get resolvedTotalItems(): number {
    return this.totalItems || this.data.length;
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.resolvedTotalItems / this.pageSize));
  }

  get usesServerPagination(): boolean {
    return this.totalItems > this.data.length && this.data.length <= this.pageSize;
  }

  get pagedData(): unknown[] {
    const sorted = this.sortedData();
    if (this.usesServerPagination) {
      return sorted;
    }

    const start = (this.currentPage - 1) * this.pageSize;
    return sorted.slice(start, start + this.pageSize);
  }

  get startItem(): number {
    return this.resolvedTotalItems === 0 ? 0 : (this.currentPage - 1) * this.pageSize + 1;
  }

  get endItem(): number {
    return Math.min(this.currentPage * this.pageSize, this.resolvedTotalItems);
  }

  trackByIndex(index: number): number {
    return index;
  }

  columnKey(column: TableColumn): string {
    return String(column.key);
  }

  cellValue(row: unknown, key: string): string {
    const value = this.asRecord(row)?.[key];
    if (value == null) {
      return '-';
    }

    return String(value);
  }

  toggleSort(column: TableColumn): void {
    if (!column.sortable) {
      return;
    }

    const key = String(column.key);
    const direction = this.sortState?.key === key && this.sortState.direction === 'asc' ? 'desc' : 'asc';
    this.sortState = { key, direction };
    this.sortChange.emit(this.sortState);
  }

  goToPage(page: number): void {
    const nextPage = Math.min(Math.max(page, 1), this.totalPages);
    if (nextPage === this.currentPage) {
      return;
    }

    this.currentPage = nextPage;
    this.pageChange.emit(nextPage);
  }

  exportCsv(): void {
    const headers = this.columns.map((column) => column.label);
    const rows = this.sortedData().map((row) => this.columns.map((column) => {
      const value = this.cellValue(row, String(column.key)).replaceAll('"', '""');
      return `"${value}"`;
    }).join(','));

    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'table-export.csv';
    link.click();
    URL.revokeObjectURL(url);
  }

  private sortedData(): unknown[] {
    if (!this.sortState) {
      return [...this.data];
    }

    const { key, direction } = this.sortState;
    return [...this.data].sort((left, right) => {
      const a = String(this.asRecord(left)?.[key] ?? '').toLowerCase();
      const b = String(this.asRecord(right)?.[key] ?? '').toLowerCase();
      return direction === 'asc' ? a.localeCompare(b) : b.localeCompare(a);
    });
  }

  private asRecord(value: unknown): Record<string, unknown> | null {
    return typeof value === 'object' && value !== null ? value as Record<string, unknown> : null;
  }
}
