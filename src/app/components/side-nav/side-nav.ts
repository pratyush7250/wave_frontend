import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzIconService } from 'ng-zorro-antd/icon';
import { RouterModule } from '@angular/router';
import { icons } from '../../shared/icons-provider';
import { CommonModule } from '@angular/common';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { Subscription } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SidebarService, SidebarMode } from '../../service/sidebar.service';

@Component({
  selector: 'app-side-nav',
  standalone: true,
  imports: [
    RouterLink,
    NzIconModule,
    NzLayoutModule,
    NzMenuModule,
    RouterModule,
    CommonModule,
    NzCardModule,
    NzButtonModule,
    NzDropDownModule,
    NzTagModule,
    FormsModule,
    NzBadgeModule
  ],
  templateUrl: './side-nav.html',
  styleUrl: './side-nav.css'
})
export class SideNav implements OnInit, OnDestroy {
  private modeSubscription!: Subscription;

  constructor(
    private iconService: NzIconService,
    private sidebarService: SidebarService,
    private router: Router,
  ) {
    this.iconService.addIcon(...icons);
  }

  isCollapsed = false;
  currentMode: SidebarMode = 'default';
  searchQuery = '';
  customerSearchQuery = '';
  customer_management_current_menue = 'Customer Management';

  // Filtered issues arrays
  filteredPaymentIssues: any[] = [];
  filteredCustomerManagementIssues: any[] = [];
  filteredPaymentBillingIssues: any[] = [];
  filteredSubscriptionBillingIssues: any[] = [];
  filteredUnitRoleManagementIssues: any[] = []

  // Original data arrays
  defaultMenus = [
    { type: 'item', title: 'Team', icon: 'team', link: '/team' },
    { type: 'item', title: 'Ticket', icon: 'file-text', link: '/ticket' },
    { type: 'item', title: 'Support', icon: 'tool', link: '/support' }
  ];

  systemManagementMenus = [
    { type: 'item', title: 'Create System', icon: 'setting', link: '/system' },
    { type: 'item', title: 'Create Subsystem', icon: 'deployment-unit', link: '/system/subscription' },
    { type: 'item', title: 'Flow Creation', icon: 'partition', link: '/system/monitoring' },
    { type: 'item', title: 'Analysis Creation', icon: 'line-chart', link: '/system/asset' }
  ];

  // Customer Management Issues
  customerManagementIssues = [
    { issue: "Logout Problem", icon: "logout", link: "/customer/logout", type: 'item' },
    { issue: "Profile picture not updating", icon: "picture", link: "/customer/profile-picture", type: 'item' },
    { issue: "Name not changing", icon: "user", link: "/customer/name-change", type: 'item' },
    { issue: "Email not changing", icon: "mail", link: "/customer/email-change", type: 'item' },
    { issue: "Password reset issue", icon: "lock", link: "/customer/password-reset", type: 'item' },
    { issue: "Two-factor authentication", icon: "safety", link: "/customer/2fa", type: 'item' }
  ];

  // Payment & Billing Management Issues
  paymentBillingIssues = [
    { issue: "Invoice Issue", icon: "file-text", link: "/payment/invoice", type: 'item' },
    { issue: "Billing Issue", icon: "dollar", link: "/payment/billing", type: 'item' },
    { issue: "Refund Request", icon: "undo", link: "/payment/refund", type: 'item' },
    { issue: "Tax Calculation", icon: "calculator", link: "/payment/tax", type: 'item' },
    { issue: "Payment Gateway Error", icon: "gateway", link: "/payment/gateway-error", type: 'item' },
    { issue: "Invoice Dispute", icon: "exception", link: "/payment/dispute", type: 'item' }
  ];

  // Subscription & Billing Management Issues
  subscriptionBillingIssues = [
    { issue: "Subscription renewal failed", icon: "reload", link: "/subscription/renewal", type: 'item' },
    { issue: "Plan upgrade/downgrade", icon: "swap", link: "/subscription/plan-change", type: 'item' },
    { issue: "Auto-renewal issue", icon: "sync", link: "/subscription/auto-renewal", type: 'item' },
    { issue: "Trial period extension", icon: "clock-circle", link: "/subscription/trial", type: 'item' },
    { issue: "Cancellation request", icon: "close-circle", link: "/subscription/cancel", type: 'item' },
    { issue: "Billing cycle change", icon: "calendar", link: "/subscription/billing-cycle", type: 'item' }
  ];

  //Unit & Role Management issue
  unitRoleManagementIssues = [
    { issue: "Unit updated, member still old", icon: "team", link: "unit/unit_issue", type: 'item' },
    { issue: "Role not Assign", icon: "reconciliation", link: "/unit/role_issue", type: 'item' },
    { issue: "Unit not Created", icon: "reconciliation", link: "/unit/unit_creation_issue", type: 'item' },

  ];

  // Payment Management Issues (for separate payment-management mode)
  paymentManagementIssues = [
    { issue: "Unit updated, member still old", icon: "team", link: "/unit_issue", type: 'item' },
    { issue: "Invoice Issue", icon: "file-text", link: "/invoice_issue", type: 'item' },
    { issue: "Billing Issue", icon: "dollar", link: "/payment/billing-issue", type: 'item' },
    { issue: "Refund Request", icon: "undo", link: "/payment/refund-request", type: 'item' },
    { issue: "Tax Calculation", icon: "calculator", link: "/payment/tax-calculation", type: 'item' },
    { issue: "Payment Gateway", icon: "gateway", link: "/payment/gateway", type: 'item' },
    { issue: "Invoice Dispute", icon: "exception", link: "/payment/invoice-dispute", type: 'item' },
    { issue: "Payment Reconciliation", icon: "reconciliation", link: "/payment/reconciliation", type: 'item' }
  ];

  // Menu items for customer management dropdown
  customerMenuItems = [
    { label: 'Customer Management' },
    { label: 'Payment & Billing Management' },
    { label: 'Subscription & Billing Management' },
    { label: 'Unit & Role Management' }

  ];

  userMenuItems = [
    { label: 'View profile', icon: 'user' },
    { label: 'Account settings', icon: 'setting' },
    { label: 'Log out', icon: 'logout' }
  ];

  ngOnInit() {
    // Subscribe to mode changes from service
    this.modeSubscription = this.sidebarService.mode$.subscribe((mode: SidebarMode) => {
      this.currentMode = mode;
      this.initializeFilteredIssues(mode);
    });

    // Also check localStorage directly for initial load
    const savedMode = localStorage.getItem('sidebarMode') as SidebarMode;
    if (savedMode) {
      this.currentMode = savedMode;
      this.initializeFilteredIssues(savedMode);
    } else {
      // Get current mode from service
      this.currentMode = this.sidebarService.getCurrentMode();
      this.initializeFilteredIssues(this.currentMode);
    }
  }


  ngOnDestroy() {
    if (this.modeSubscription) {
      this.modeSubscription.unsubscribe();
    }
  }

  // Initialize filtered issues based on mode
  private initializeFilteredIssues(mode: SidebarMode) {
    switch (mode) {
      case 'payment-management':
        this.filteredPaymentIssues = [...this.paymentManagementIssues];
        break;
      case 'customer-management':
        this.filteredCustomerManagementIssues = [...this.customerManagementIssues];
        this.filteredPaymentBillingIssues = [...this.paymentBillingIssues];
        this.filteredSubscriptionBillingIssues = [...this.subscriptionBillingIssues];
        this.filteredUnitRoleManagementIssues = [...this.unitRoleManagementIssues];
        // Also restore customer menu selection from localStorage if available
        const savedMenu = localStorage.getItem('customerManagementMenu');
        if (savedMenu) {
          this.customer_management_current_menue = savedMenu;
        }
        break;
    }
  }



  // Filter customer issues based on selected menu
  filterCustomerIssues() {
    const query = this.customerSearchQuery.toLowerCase().trim();

    if (!query) {
      // Reset all filtered arrays
      this.filteredCustomerManagementIssues = [...this.customerManagementIssues];
      this.filteredPaymentBillingIssues = [...this.paymentBillingIssues];
      this.filteredSubscriptionBillingIssues = [...this.subscriptionBillingIssues];
      this.filteredUnitRoleManagementIssues = [...this.unitRoleManagementIssues];

      return;
    }

    // Filter based on current menu selection
    switch (this.customer_management_current_menue) {
      case 'Customer Management':
        this.filteredCustomerManagementIssues = this.customerManagementIssues.filter(issue =>
          issue.issue.toLowerCase().includes(query)
        );
        break;
      case 'Payment & Billing Management':
        this.filteredPaymentBillingIssues = this.paymentBillingIssues.filter(issue =>
          issue.issue.toLowerCase().includes(query)
        );
        break;
      case 'Subscription & Billing Management':
        this.filteredSubscriptionBillingIssues = this.subscriptionBillingIssues.filter(issue =>
          issue.issue.toLowerCase().includes(query)
        );
        break;
      case 'Unit & Role Management':
        this.filteredUnitRoleManagementIssues = this.unitRoleManagementIssues.filter(issue =>
          issue.issue.toLowerCase().includes(query)
        );
        break;
    }
  }

  // Clear customer search
  clearCustomerSearch() {
    this.customerSearchQuery = '';
    this.filterCustomerIssues();
  }

  // Get current filtered issues array based on menu selection
  getCurrentFilteredIssues(): any[] {
    switch (this.customer_management_current_menue) {
      case 'Customer Management':
        return this.filteredCustomerManagementIssues;
      case 'Payment & Billing Management':
        return this.filteredPaymentBillingIssues;
      case 'Subscription & Billing Management':
        return this.filteredSubscriptionBillingIssues;
      case 'Unit & Role Management':
        return this.unitRoleManagementIssues;
      default:
        return [];
    }
  }

  // Handle customer management menu selection
  handleCustomerManagementMenu(menuLabel: string) {
    this.customer_management_current_menue = menuLabel;
    // Save to localStorage
    localStorage.setItem('customerManagementMenu', menuLabel);
    this.customerSearchQuery = ''; // Clear search when switching menus
    this.filterCustomerIssues(); // Re-filter issues

    console.log("Customer management menu changed to:", this.customer_management_current_menue);
  }

  // Filter payment issues (for payment-management mode)
  filterPaymentIssues() {
    if (!this.searchQuery.trim()) {
      this.filteredPaymentIssues = [...this.paymentManagementIssues];
    } else {
      const query = this.searchQuery.toLowerCase().trim();
      this.filteredPaymentIssues = this.paymentManagementIssues.filter(issue =>
        issue.issue.toLowerCase().includes(query)
      );
    }
  }

  // Clear search (for payment-management mode)
  clearSearch() {
    this.searchQuery = '';
    this.filteredPaymentIssues = [...this.paymentManagementIssues];
  }

  resetToDefaultSidebar() {
    this.sidebarService.resetToDefault();
    // Also clear any saved menu selections
    localStorage.removeItem('customerManagementMenu');
  }

  backToMain() {
    this.resetToDefaultSidebar();
    this.router.navigate(['/support']);
  }

  handleUserMenuItemClick(item: any) {
    console.log(`User clicked: ${item.label}`);
    // Add your user menu item logic here
  }

  goToInbox() {
    console.log('Navigating to Inbox...');
    this.router.navigate(['/inbox']);
  }
}