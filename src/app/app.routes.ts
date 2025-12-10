import { Routes } from '@angular/router';
import { Support } from './components/support/support';
import { Home } from './components/home/home';
import { Ticket } from './components/ticket/ticket';
import { Team } from './components/team/team';
import { Customers } from './components/customers/customers';
import { InvoiceIssue } from './components/payment/invoice-issue/invoice-issue';
import { UnitIssue } from './components/payment/unit-issue/unit-issue';

export const routes: Routes = [
    { path: '', component: Home, pathMatch: 'full' },
    { path: 'support', component: Support },
    { path: 'ticket', component: Ticket },
    { path: 'team', component: Team },
    { path: 'unit/unit_issue', component: UnitIssue },
    { path: 'payment/invoice', component: InvoiceIssue },
    { path: 'customer', component: Customers },



];