import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface TicketInfo {
  id: string;
  subject: string;
  priority: 'High' | 'Medium' | 'Low';
  assignee: string;
  profile: string;
  role: string;
  dueDate: string;
}

interface ApiResponse {
  status: string;
  code: number;
  message: string;
  data: TicketInfo[];
}

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  private apiUrl = environment.APIUrl;
  apptitle=signal<string>(environment.displayname)
  constructor(private http: HttpClient) {}

  getTickets(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(this.apiUrl+"/api/tickets");
  }
}