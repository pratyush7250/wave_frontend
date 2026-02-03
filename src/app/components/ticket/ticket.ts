import { Component, signal, computed, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { TicketService,TicketInfo  } from '../../service/ticket.serive'; 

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
    HttpClientModule,
    NzTableModule,
    NzTagModule,
    NzInputModule,
    NzSelectModule,
    NzIconModule,
    NzEmptyModule,
    NzSpinModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ticket.html',
  styleUrl: './ticket.css',
})
export class Ticket implements OnInit {
  // === Inject Services ===
  private ticketService = inject(TicketService);

  // === State (Signals) ===
  searchText = signal('');
  selectedPriority = signal('All');
  selectedRole = signal('All');
  isLoading = signal(false);
  error = signal<string | null>(null);
  
  // Store all tickets from API
  allTickets = signal<TicketInfo[]>([]);
  
  // Store app title
  appTitle = signal<string>('');

  // === Lifecycle ===
  ngOnInit(): void {
    this.loadTickets();
  }

  // === Methods ===
  loadTickets(): void {
    this.isLoading.set(true);
    this.error.set(null);
    this.appTitle.set(this.ticketService.apptitle());
    this.ticketService.getTickets().subscribe({
      next: (response) => {
        this.allTickets.set(response.data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading tickets:', err);
        this.error.set('Failed to load tickets. Please try again later.');
        this.isLoading.set(false);
      }
    });
  }

  // === Computed State (Filtering Logic) ===
  filteredTickets = computed(() => {
    const search = this.searchText().toLowerCase().trim();
    const priority = this.selectedPriority();
    const role = this.selectedRole();
    const tickets = this.allTickets();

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

  // === Helper Methods ===
  priorityColor(priority: string) {
    switch (priority) {
      case 'High': return 'volcano';
      case 'Medium': return 'gold';
      case 'Low': return 'green';
      default: return 'blue';
    }
  }

  retryLoading(): void {
    this.loadTickets();
  }
}