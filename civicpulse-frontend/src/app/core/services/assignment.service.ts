import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AssignRequest } from '../../models/grievance.model';
import { OfficerLoadInfo } from '../../models/officer.model';

@Injectable({ providedIn: 'root' })
export class AssignmentService {

  private apiUrl = `${environment.apiUrl}/admin/assignment`;

  constructor(private http: HttpClient) {}

  getEligibleOfficers(grievanceId: number): Observable<OfficerLoadInfo[]> {
    return this.http.get<OfficerLoadInfo[]>(
      `${this.apiUrl}/eligible/${grievanceId}`
    );
  }

  assign(request: AssignRequest): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(
      `${this.apiUrl}/assign`, request
    );
  }

  autoAssignAll(): Observable<{ assigned: number; message: string }> {
    return this.http.post<{ assigned: number; message: string }>(
      `${this.apiUrl}/auto-assign-all`, {}
    );
  }

  getOfficerLoads(): Observable<OfficerLoadInfo[]> {
    return this.http.get<OfficerLoadInfo[]>(
      `${this.apiUrl}/officer-loads`
    );
  }
}