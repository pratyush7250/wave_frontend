import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
@Component({
  selector: 'app-resolution',
  imports: [
     CommonModule,
    FormsModule,
    NzCardModule,
    NzSelectModule,
    NzButtonModule,
    NzInputModule
  ],
  templateUrl: './resolution.html',
  styleUrl: './resolution.css',
})
export class Resolution {
 @Input() issueType!: string;
  @Input() referenceData: any;

  @Output() resolved = new EventEmitter<any>();
  @Output() escalated = new EventEmitter<any>();

  correctionType: string | null = null;
  currentStatus: string | null = null;
  actionNotes: string = '';

  correctionOptions = [
    { label: 'Cancel Invoice', value: 'cancel_invoice' },
    { label: 'Regenerate Invoice', value: 'regenerate_invoice' },
    { label: 'Apply Credit Note', value: 'credit_note' },
    { label: 'Manual Payment Sync', value: 'payment_sync' },
    { label: 'Refund Payment', value: 'refund' }
  ];

  markResolved() {
    this.resolved.emit({
      correctionType: this.correctionType,
      status: this.currentStatus,
      notes: this.actionNotes,
      reference: this.referenceData
    });
  }

  raiseEscalation() {
    this.escalated.emit({
      issueType: this.issueType,
      correctionType: this.correctionType,
      notes: this.actionNotes,
      reference: this.referenceData
    });
  }
}


