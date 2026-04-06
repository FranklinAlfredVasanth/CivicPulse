import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface CategoryStat {
  category: string;
  count: number;
  icon: string;
}

export interface SlaStat {
  department: string;
  compliance: number;
}

export interface ZoneStat {
  zone: number;
  zoneName: string;
  count: number;
  level: 'HIGH' | 'MEDIUM' | 'LOW';
}

export interface MonthlyTrend {
  month: string;
  count: number;
}

export interface ResolutionStat {
  resolved: number;
  inProgress: number;
  pending: number;
  total: number;
}

export interface AdminAnalytics {
  totalComplaints:    number;
  avgResolutionDays:  number;
  slaCompliancePct:   number;
  avgCitizenRating:   number;
  byCategory:         CategoryStat[];
  slaByDept:          SlaStat[];
  byZone:             ZoneStat[];
  resolutionOverview: ResolutionStat;
}

export interface OfficerAnalytics {
  assigned:          number;
  resolved:          number;
  inProgress:        number;
  slaBreached:       number;
  escalated:         number;
  slaCompliance:     number;
  avgResolutionDays: number;
  avgRating:         number;
  monthlyTrend:      MonthlyTrend[];
  recentResolved:    any[];
}

@Injectable({ providedIn: 'root' })
export class ReportService {

  private apiUrl = `${environment.apiUrl}/reports`;

  constructor(private http: HttpClient) {}

  getAdminAnalytics(month?: string): Observable<AdminAnalytics> {
    let params = new HttpParams();
    if (month) params = params.set('month', month);
    return this.http.get<AdminAnalytics>(`${this.apiUrl}/admin`, { params });
  }

  getOfficerAnalytics(month?: string): Observable<OfficerAnalytics> {
    let params = new HttpParams();
    if (month) params = params.set('month', month);
    return this.http.get<OfficerAnalytics>(`${this.apiUrl}/officer`, { params });
  }

  downloadReport(type: 'admin' | 'officer', month?: string): Observable<Blob> {
    let params = new HttpParams();
    if (month) params = params.set('month', month);
    return this.http.get(
      `${this.apiUrl}/${type}/download`,
      { params, responseType: 'blob' }
    );
  }
}