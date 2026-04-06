import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class OfficerService {

  private apiUrl = `${environment.apiUrl}/officer`;

  constructor(private http: HttpClient) {}

  getMyStats(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/stats`);
  }

  getDeptAnalytics(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/dept-analytics`);
  }

  getRecentResolved(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/recent-resolved`);
  }
}