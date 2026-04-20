import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, forwardRef, Input, Output, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-image-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './image-upload.component.html',
  styleUrl: './image-upload.component.css',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ImageUploadComponent),
      multi: true
    }
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ImageUploadComponent implements ControlValueAccessor {
  @ViewChild('inputRef') inputRef?: ElementRef<HTMLInputElement>;
  @Input() multiple = true;
  @Output() primaryChange = new EventEmitter<string>();

  previews: string[] = [];
  disabled = false;
  private onChange: (value: File[]) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  writeValue(value: File[] | null): void {
    this.previews = (value ?? []).map((file) => URL.createObjectURL(file));
  }

  registerOnChange(fn: (value: File[]) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    const files = Array.from(event.dataTransfer?.files ?? []);
    this.commit(files);
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.commit(Array.from(input.files ?? []));
  }

  markPrimary(url: string): void {
    this.primaryChange.emit(url);
  }

  private commit(files: File[]): void {
    if (this.disabled || !files.length) {
      return;
    }

    this.previews = files.map((file) => URL.createObjectURL(file));
    this.onChange(files);
    this.onTouched();
  }
}
