import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Plan } from '../models/ai-planner.model';

@Injectable({
  providedIn: 'root'
})
export class AiPlannerService {

  private readonly apiUrl = 'http://127.0.0.1:8000/api/planner/';

  constructor(private http: HttpClient) {}

  generatePlan(idea: string): Observable<Plan> {
    return this.http.post<Plan>(this.apiUrl, {
      idea
    });
  }
}