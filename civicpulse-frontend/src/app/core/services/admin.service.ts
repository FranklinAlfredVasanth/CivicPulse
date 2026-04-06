import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Officer, OfficerRequest } from '../../models/officer.model';
import { Department } from '../../models/department.model';

@Injectable({ providedIn: 'root' })
export class AdminService {

  private apiUrl = `${environment.apiUrl}/admin`;

  constructor(private http: HttpClient) {}

  getAllOfficers(): Observable<Officer[]> {
    return this.http.get<Officer[]>(`${this.apiUrl}/officers`);
  }

  createOfficer(request: OfficerRequest): Observable<Officer> {
    return this.http.post<Officer>(`${this.apiUrl}/officers`, request);
  }

  updateOfficer(id: number, request: OfficerRequest): Observable<Officer> {
    return this.http.put<Officer>(`${this.apiUrl}/officers/${id}`, request);
  }

  deactivateOfficer(id: number): Observable<{ message: string }> {
    return this.http.patch<{ message: string }>(
      `${this.apiUrl}/officers/${id}/deactivate`, {}
    );
  }

  getAllDepartments(): Observable<Department[]> {
    return this.http.get<Department[]>(`${this.apiUrl}/departments`);
  }

  getDashboardStats(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/dashboard-stats`);
  }

  getAnalytics(month?: string): Observable<any> {
    const params = month ? `?month=${month}` : '';
    return this.http.get<any>(`${this.apiUrl}/analytics${params}`);
  }
}