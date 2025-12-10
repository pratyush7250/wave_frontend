import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// ✅ NG-ZORRO imports
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzButtonModule } from 'ng-zorro-antd/button';

@Component({
  selector: 'app-dynamic-form',
  standalone: true,
  templateUrl: './dynamicForm.html',
  styleUrl: './dynamicForm.css',
  imports: [
    CommonModule,
    ReactiveFormsModule,   // ✅ REQUIRED
    NzInputModule,         // ✅ REQUIRED
    NzSelectModule,        // ✅ REQUIRED
    NzButtonModule         // ✅ REQUIRED
  ]
})
export class DynamicForm implements OnInit {

  @Input() schema: any[] = [];
  @Output() formSubmit = new EventEmitter<any>();

  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.buildForm();
  }

  buildForm() {
    const group: any = {};

    this.schema.forEach(field => {
      const validators = [];

      if (field.validations?.required)
        validators.push(Validators.required);

      if (field.validations?.email)
        validators.push(Validators.email);

      if (field.validations?.minLength)
        validators.push(Validators.minLength(field.validations.minLength));

      group[field.name] = ['', validators];
    });

    this.form = this.fb.group(group);
  }

  submit() {
    this.form.markAllAsTouched();

    if (this.form.valid) {
      this.formSubmit.emit(this.form.value);
    }
  }
}
