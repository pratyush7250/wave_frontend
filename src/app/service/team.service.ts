import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ActivityItem {
  type: 'comment' | 'status' | 'file';
  actor: string;
  details: string;
  date: string;
  statusChange?: { from: string; to: string };
  tag?: string;
}

export interface UserPermissions {
  key: string;
  name: string;
  description: string;
  value: boolean;
}

export interface Member {
  _id?: string;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
  activity: string;
  profile: string;
  permissions: UserPermissions[];
  activityLog: ActivityItem[];
}

export interface Invited {
  _id?: string;
  name: string;
  email: string;
  role: string;
  inviteDate: string;
  status: 'Pending' | 'Expired';
  profile: string;
  description: string;
}

export interface Suspended {
  _id?: string;
  name: string;
  email: string;
  role: string;
  date: string;
  profile: string;
  status: 'Pending' | 'Expired';
}

export interface ApiResponse<T> {
  status: string;
  code: number;
  message: string;
  data: T;
}

export interface ProfileUpdateRequest {
  email: string;
  name: string;
  role: string;
}

export interface DeactivateRequest {
  email: string;
  name: string;
  role: string;
}

export interface InvitationRequest {
  email: string;
  name: string;
  role: string;
  description?: string;
}

export interface ApiResponseMessage {
  success: boolean;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class TeamService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:5000';

  // Get all internal members
  getInternalMembers(): Observable<ApiResponse<Member[]>> {
    return this.http.get<ApiResponse<Member[]>>(`${this.baseUrl}/api/internal-members`);
  }

  // Get all invited members
  getInvitedMembers(): Observable<ApiResponse<Invited[]>> {
    return this.http.get<ApiResponse<Invited[]>>(`${this.baseUrl}/api/invited-members`);
  }

  // Get all suspended members
  getSuspendedMembers(): Observable<ApiResponse<Suspended[]>> {
    return this.http.get<ApiResponse<Suspended[]>>(`${this.baseUrl}/api/suspended-members`);
  }

  // Update profile
  updateProfile(data: ProfileUpdateRequest): Observable<ApiResponseMessage> {
    return this.http.put<ApiResponseMessage>(`${this.baseUrl}/api/team/profileUpdate`, data);
  }

  // Deactivate/Activate account
  deactivateAccount(data: DeactivateRequest): Observable<ApiResponseMessage> {
    return this.http.post<ApiResponseMessage>(`${this.baseUrl}/api/team/deactivate`, data);
  }

  // Send invitation
  sendInvitation(data: InvitationRequest): Observable<ApiResponseMessage> {
    return this.http.post<ApiResponseMessage>(`${this.baseUrl}/api/team/invitation`, data);
  }
}