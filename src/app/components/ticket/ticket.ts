import { Component, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzEmptyModule } from 'ng-zorro-antd/empty';

interface TicketInfo {
  id: string;
  subject: string;
  priority: 'High' | 'Medium' | 'Low';
  assignee: string;
  profile: string;
  role: string;
  dueDate: string;
}

interface Stats {
  total: number;
  high: number;
  medium: number;
  low: number;
}

@Component({
  selector: 'app-ticket',
  imports: [
     CommonModule,
    FormsModule,
    NzTableModule,
    NzTagModule,
    NzInputModule,
    NzSelectModule,
    NzIconModule,
    NzEmptyModule
  ],
    changeDetection: ChangeDetectionStrategy.OnPush,

  templateUrl: './ticket.html',
  styleUrl: './ticket.css',
})
export class Ticket {
 // === State (Signals) ===
  searchText = signal('');
  selectedPriority = signal('All');
  selectedRole = signal('All'); // Now functional

  allTickets: TicketInfo[] = [
    {
      id: '#TC_0123',
      subject: 'Invoice Issue - Missing VAT Receipt',
      priority: 'High',
      assignee: 'Prayush Mohanty',
      profile: 'https://placehold.co/100x100/93c5fd/1e3a8a?text=PM',
      role: 'Asset Management',
      dueDate: '29/12/2025'
    },
    {
      id: '#TC_0126',
      subject: 'Asset Upload Failed - Invalid Format',
      priority: 'Low',
      assignee: 'Prayush Mohanty',
      profile: 'https://placehold.co/100x100/93c5fd/1e3a8a?text=PM',
      role: 'Customer Support',
      dueDate: '26/12/2025'
    },
    {
      id: '#TC_0128',
      subject: 'Urgent System Creation Request',
      priority: 'High',
      assignee: 'Prayush Mohanty',
      profile: 'https://placehold.co/100x100/93c5fd/1e3a8a?text=PM',
      role: 'Asset Management',
      dueDate: '29/12/2025'
    },
    {
      id: '#TC_0129',
      subject: 'User Login Problem - Forgot Password',
      priority: 'Medium',
      assignee: 'Prayush Mohanty',
      profile: 'https://placehold.co/100x100/93c5fd/1e3a8a?text=PM',
      role: 'Customer Support',
      dueDate: '30/12/2025'
    },
    {
      id: '#TC_0130',
      subject: 'Database Connection Timeout Issue',
      priority: 'High',
      assignee: 'Prayush Mohanty',
      profile: 'https://placehold.co/100x100/93c5fd/1e3a8a?text=PM',
      role: 'Finance Team',
      dueDate: '28/12/2025'
    },
    {
      id: '#TC_0131',
      subject: 'Missing Documentation for Feature X',
      priority: 'Low',
      assignee: 'Prayush Mohanty',
      profile: 'https://placehold.co/100x100/93c5fd/1e3a8a?text=PM',
      role: 'Finance Team',
      dueDate: '01/01/2026'
    },
  ];

  // === Computed State (Filtering Logic) ===
  filteredTickets = computed(() => {
    const search = this.searchText().toLowerCase().trim();
    const priority = this.selectedPriority();
    const role = this.selectedRole();
    const tickets = this.allTickets;

    return tickets.filter(ticket => {
      // 1. Search filter
      const matchesSearch = !search ||
        ticket.subject.toLowerCase().includes(search) ||
        ticket.id.toLowerCase().includes(search);
      
      // 2. Priority filter
      const matchesPriority = priority === 'All' || ticket.priority === priority;
      
      // 3. Role filter
      const matchesRole = role === 'All' || ticket.role === role;
      
      return matchesSearch && matchesPriority && matchesRole;
    });
  });

  // === Computed State (Stats) ===
  filteredStats = computed<Stats>(() => {
    const filtered = this.filteredTickets();
    return {
      total: filtered.length,
      high: filtered.filter(t => t.priority === 'High').length,
      medium: filtered.filter(t => t.priority === 'Medium').length,
      low: filtered.filter(t => t.priority === 'Low').length
    };
  });

  // === Methods ===
  priorityColor(priority: string) {
    switch (priority) {
      case 'High': return 'volcano'; // red
      case 'Medium': return 'gold'; // yellow/orange
      case 'Low': return 'green';
      default: return 'blue';
    }
  }
}