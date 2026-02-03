import { Component } from '@angular/core';

@Component({
  selector: 'app-customers',
  imports: [],
  templateUrl: './customers.html',
  styleUrl: './customers.css',
})
export class Customers {
    data: any = null; // ✅ ADD THIS

onIssueResolved(event: any) {
  console.log('Issue resolved:', event);
}

onEscalation(event: any) {
  console.log('Escalated:', event);
}

}
