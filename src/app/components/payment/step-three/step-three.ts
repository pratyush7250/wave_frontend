import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-step-three',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './step-three.html',
  styleUrls: ['./step-three.css']
})
export class StepThree {

  @Input() stepThreeData: any;   // Dynamic form data from backend
  @Input() onSubmitFix: any;     // Parent submit function

  formModel: any = {};           // Holds user editable fields
  result: any = null;            // Stores backend response

  ngOnInit() {
    this.formModel = this.clone(this.stepThreeData);
  }

  clone(obj: any) {
    return JSON.parse(JSON.stringify(obj));
  }

  isObject(value: any) {
    return value && typeof value === 'object' && !Array.isArray(value);
  }

  isArray(value: any) {
    return Array.isArray(value);
  }

  isPrimitive(value: any) {
    return (
      value === null ||
      ['string', 'number', 'boolean'].includes(typeof value)
    );
  }

  objectKeys(obj: any) {
    return Object.keys(obj || {});
  }

  async submit() {
    if (this.onSubmitFix) {
      const res = await this.onSubmitFix(this.formModel);
      this.result = res;    // show response dynamically
    }
  }
}
