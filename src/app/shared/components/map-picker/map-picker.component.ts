import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, forwardRef, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import * as L from 'leaflet';

export interface MapCoordinates {
  lat: number;
  lng: number;
}

@Component({
  selector: 'app-map-picker',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './map-picker.component.html',
  styleUrl: './map-picker.component.css',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MapPickerComponent),
      multi: true
    }
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MapPickerComponent implements AfterViewInit, ControlValueAccessor {
  @ViewChild('map', { static: true }) mapRef!: ElementRef<HTMLDivElement>;
  @Output() locationChange = new EventEmitter<MapCoordinates>();

  private map?: L.Map;
  private marker?: L.Marker;
  private value: MapCoordinates = { lat: 6.3703, lng: 2.3912 };
  private onChange: (value: MapCoordinates) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  ngAfterViewInit(): void {
    this.map = L.map(this.mapRef.nativeElement).setView([this.value.lat, this.value.lng], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(this.map);
    this.marker = L.marker([this.value.lat, this.value.lng], { draggable: true }).addTo(this.map);
    this.marker.on('dragend', () => {
      const latlng = this.marker?.getLatLng();
      if (latlng) {
        this.commit({ lat: latlng.lat, lng: latlng.lng });
      }
    });
    this.map.on('click', (event) => this.commit({ lat: event.latlng.lat, lng: event.latlng.lng }));
  }

  writeValue(value: MapCoordinates | null): void {
    if (value) {
      this.value = value;
      this.marker?.setLatLng([value.lat, value.lng]);
      this.map?.setView([value.lat, value.lng]);
    }
  }

  registerOnChange(fn: (value: MapCoordinates) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  private commit(value: MapCoordinates): void {
    this.value = value;
    this.onChange(value);
    this.onTouched();
    this.locationChange.emit(value);
  }
}
