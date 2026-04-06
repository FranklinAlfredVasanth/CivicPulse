import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface GeoTagResult {
  verified: boolean;
  latitude?: number;
  longitude?: number;
  timestamp?: string;
  accuracy?: number;
  device?: string;
  reason?: string;
}

@Injectable({ providedIn: 'root' })
export class FileUploadService {

  private apiUrl = `${environment.apiUrl}/files`;

  constructor(private http: HttpClient) {}

  uploadPhoto(file: File): Observable<{ url: string }> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<{ url: string }>(`${this.apiUrl}/upload`, formData);
  }

  async extractGeoTag(file: File): Promise<GeoTagResult> {
    try {
      const exifr = await import('exifr');
      const gps   = await exifr.gps(file);
      if (!gps || gps.latitude == null || gps.longitude == null) {
        return { verified: false, reason: 'No GPS data found in this photo.' };
      }
      const exif = await exifr.parse(file, { tiff: true, exif: true, gps: true });
      return {
        verified:  true,
        latitude:  +gps.latitude.toFixed(6),
        longitude: +gps.longitude.toFixed(6),
        timestamp: exif?.DateTimeOriginal
          ? new Date(exif.DateTimeOriginal).toISOString()
          : new Date(file.lastModified).toISOString(),
        accuracy: 4,
        device:   exif?.Make && exif?.Model ? `${exif.Make} ${exif.Model}` : 'Unknown device'
      };
    } catch {
      return { verified: false, reason: 'Could not read EXIF data from this file.' };
    }
  }

  validateImageFile(file: File): { valid: boolean; error?: string } {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return { valid: false, error: 'Only JPG, PNG, and WEBP files are allowed.' };
    }
    if (file.size > 5 * 1024 * 1024) {
      return { valid: false, error: 'File size must be under 5MB.' };
    }
    return { valid: true };
  }
}