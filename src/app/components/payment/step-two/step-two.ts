import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-step-two',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './step-two.html',
  styleUrls: ['./step-two.css']
})
export class StepTwo {

  @Input() response: any;   // FULL backend JSON

  // Helpers
  objectKeys(obj: any) {
    return obj ? Object.keys(obj) : [];
  }

  isArray(value: any): boolean {
    return Array.isArray(value);
  }

  isObject(value: any): boolean {
    return value && typeof value === 'object' && !Array.isArray(value);
  }

  isPrimitive(value: any): boolean {
    return (
      value === null ||
      ['string', 'number', 'boolean'].includes(typeof value)
    );
  }

  isArrayOfObjects(arr: any[]): boolean {
    return arr.length > 0 && typeof arr[0] === 'object' && !Array.isArray(arr[0]);
  }

  getObjectKeysOfArray(arr: any[]): string[] {
    const keys = new Set<string>();
    arr.forEach(item => {
      if (item && typeof item === 'object') {
        Object.keys(item).forEach(k => keys.add(k));
      }
    });
    return Array.from(keys);
  }
}
