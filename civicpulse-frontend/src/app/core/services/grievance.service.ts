import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  Grievance, GrievanceRequest,
  StatusUpdateRequest, GrievanceFilterParams
} from '../../models/grievance.model';

@Injectable({ providedIn: 'root' })
export class GrievanceService {

  private apiUrl = `${environment.apiUrl}/grievances`;

  constructor(private http: HttpClient) {}

  submit(request: GrievanceRequest, photo?: File): Observable<Grievance> {
    const formData = new FormData();
    formData.append('data', new Blob([JSON.stringify(request)], { type: 'application/json' }));
    if (photo) formData.append('photo', photo);
    return this.http.post<Grievance>(`${this.apiUrl}/submit`, formData);
  }

  getMyGrievances(): Observable<Grievance[]> {
    return this.http.get<Grievance[]>(`${this.apiUrl}/mine`);
  }

  getById(id: number): Observable<Grievance> {
    return this.http.get<Grievance>(`${this.apiUrl}/${id}`);
  }

  getAll(params?: GrievanceFilterParams): Observable<Grievance[]> {
    let httpParams = new HttpParams();
    if (params) {
      Object.entries(params).forEach(([key, val]) => {
        if (val !== undefined && val !== null) {
          httpParams = httpParams.set(key, String(val));
        }
      });
    }
    return this.http.get<Grievance[]>(`${this.apiUrl}/all`, { params: httpParams });
  }

  getAssignedToMe(): Observable<Grievance[]> {
    return this.http.get<Grievance[]>(`${this.apiUrl}/assigned`);
  }

  updateStatus(request: StatusUpdateRequest, photo?: File): Observable<Grievance> {
    const formData = new FormData();
    formData.append('data', new Blob([JSON.stringify(request)], { type: 'application/json' }));
    if (photo) formData.append('photo', photo);
    return this.http.put<Grievance>(`${this.apiUrl}/status`, formData);
  }
}