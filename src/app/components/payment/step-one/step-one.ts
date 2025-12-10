import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-step-one',
  imports: [CommonModule,FormsModule],
  templateUrl: './step-one.html',
  styleUrl: './step-one.css',
})
export class StepOne {
 @Input() response: any;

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

  // Checks if array contains objects
  isArrayOfObjects(arr: any[]): boolean {
    return arr.length > 0 && typeof arr[0] === 'object' && !Array.isArray(arr[0]);
  }

  // Gets unique keys from all objects inside array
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
