import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Feedback, FeedbackRequest } from '../../models/feedback.model';

@Injectable({ providedIn: 'root' })
export class FeedbackService {

  private apiUrl = `${environment.apiUrl}/feedback`;

  constructor(private http: HttpClient) {}

  submit(request: FeedbackRequest): Observable<Feedback> {
    return this.http.post<Feedback>(`${this.apiUrl}/submit`, request);
  }

  getPendingFeedback(): Observable<Feedback[]> {
    return this.http.get<Feedback[]>(`${this.apiUrl}/pending`);
  }

  getMyFeedback(): Observable<Feedback[]> {
    return this.http.get<Feedback[]>(`${this.apiUrl}/mine`);
  }
}