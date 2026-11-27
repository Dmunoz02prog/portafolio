import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Plan } from '../models/ai-planner.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AiPlannerService {

  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  generatePlan(idea: string): Observable<Plan> {
    return this.http.post<Plan>(this.apiUrl, {
      idea
    });
  }
}