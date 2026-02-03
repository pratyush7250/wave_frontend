import { Routes } from '@angular/router';
import { Support } from './components/support/support';
import { Ticket } from './components/ticket/ticket';
import { Team } from './components/team/team';
import { Customers } from './pages/customers/customers'; 
import { InvoiceIssue } from './pages/payment-invoice/invoice-issue/invoice-issue'; 
import { UnitIssue } from './pages/unit-team/unit-issue/unit-issue'; 
import { Home } from './pages/home/home';

export const routes: Routes = [
    { path: '', component: Home, pathMatch: 'full' },
    { path: 'support', component: Support },
    { path: 'ticket', component: Ticket },
    { path: 'team', component: Team },
    { path: 'unit/unit_issue', component: UnitIssue },
    { path: 'payment/invoice', component: InvoiceIssue },
    { path: 'customer', component: Customers },



];