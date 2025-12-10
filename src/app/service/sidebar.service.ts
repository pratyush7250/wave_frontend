// shared/sidebar.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type SidebarMode = 'default' | 'system-management' | 'payment-management' | 'monitoring-management' | 'asset-management' | 'unit-team-management' | 'customer-management' | 'subscription-management';

@Injectable({
  providedIn: 'root'
})
export class SidebarService {
  private modeSubject: BehaviorSubject<SidebarMode>;
  public mode$: Observable<SidebarMode>;

  constructor() {
    // Initialize with stored value or default
    const savedMode = localStorage.getItem('sidebarMode') as SidebarMode;
    const initialMode = savedMode || 'default';
    this.modeSubject = new BehaviorSubject<SidebarMode>(initialMode);
    this.mode$ = this.modeSubject.asObservable();
  }

  setMode(mode: SidebarMode) {
    // Save to localStorage
    localStorage.setItem('sidebarMode', mode);
    this.modeSubject.next(mode);
  }

  getCurrentMode(): SidebarMode {
    return this.modeSubject.value;
  }

  resetToDefault() {
    this.setMode('default');
  }

  // Clear localStorage if needed
  clearSavedMode() {
    localStorage.removeItem('sidebarMode');
    this.setMode('default');
  }
}