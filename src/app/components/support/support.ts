import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { Router } from '@angular/router';
import { icons } from '../../shared/icons-provider';
import { NzIconService } from 'ng-zorro-antd/icon';
import { SidebarService } from '../../service/sidebar.service';

interface DashboardCard {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;
  route?: string;
  mode?: string;
}

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    NzLayoutModule
  ],
  templateUrl: './support.html',
  styleUrl: './support.css',
})
export class Support {
  constructor(
    private iconService: NzIconService,
    private router: Router,
    private sidebarService: SidebarService
  ) {
    this.iconService.addIcon(...icons);
  }

  cards: DashboardCard[] = [
    {
      id: 'system',
      title: 'System',
      subtitle: 'Management',
      icon: 'setting',
      route: '/system',
      mode: 'system-management'
    },
    {
      id: 'monitoring',
      title: 'Monitoring',
      icon: 'pie-chart',
      route: '/monitor',
      mode: 'monitoring-management'
    },
    {
      id: 'customer',
      title: 'Customer',
      subtitle: 'Management',
      route: '/customer',
      icon: 'user',
      mode: 'customer-management'
    }
  ];

  onCardClick(card: DashboardCard) {
    if (card.mode) {
      // Set sidebar mode using the service (which will save to localStorage)
      this.sidebarService.setMode(card.mode as any);
      
      // Navigate to route if specified
      if (card.route) {
        this.router.navigate([card.route]);
      }
    } else {
      console.log('card clicked', card);
    }
  }
}