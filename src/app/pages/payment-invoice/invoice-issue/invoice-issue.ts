import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IssueService } from '../../../service/issue.service';
import { StepOne } from '../../../components/step-one/step-one';
import { StepTwo } from '../../../components/step-two/step-two';

import { NzStepsModule } from 'ng-zorro-antd/steps';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { DynamicForm } from '../../../components/form/dynamicForm';
@Component({
  selector: 'app-issue2',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    StepOne,
    StepTwo,
    NzStepsModule,
    NzButtonModule,
    NzInputModule,
    NzIconModule,
    NzSelectModule,
    NzCardModule,
    NzModalModule,
    DynamicForm
  ],
  templateUrl: './invoice-issue.html',
  styleUrl: './invoice-issue.css',
})
export class InvoiceIssue {
  currentStep: number = 0;

  testForm: FormGroup;

  data: any = null;
  logs: any = null;
  logsError: string | null = null;
  testResult: any = null;

  isLoading: boolean = false;
  isLogsLoading: boolean = false;
  isTestLoading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private issueService: IssueService,
    private message: NzMessageService
  ) {



    // ✅ Updated Test Form Fields
    this.testForm = this.fb.group({
      plan_code: ['', Validators.required],
      plan_name: ['', Validators.required],
      unit_id: ['', Validators.required],
      auto_collect: ['', Validators.required],
      end_of_term: ['', Validators.required]
    });
  }

  isModalVisible = false;

  statusCodes = [200, 201, 400, 401, 403, 404, 500, 502, 503];

  form = {
    endpoint: '',
    status_code: null,
    response_time: null,
    error_message: ''
  };

  //investigation formschema
  formSchema = [
    {
      type: 'text',
      label: 'Unit ID',
      name: 'unitId',
      placeholder: 'Enter Unit ID',
      validations: { required: true }
    }]

  testFormSchema = [
    {
      type: 'text',
      label: 'Card ID',
      name: 'card_id',
      placeholder: 'Enter Card ID',
      validations: { required: true }
    },
    {
      type: 'Number',
      label: 'Excange Rate',
      name: 'exchange_rate',
      placeholder: 'Enter Exchange Rate',
      validations: { required: true }
    },
    {
      type: 'dropdown',
      label: 'Plan Code',
      name: 'plan_code',
      placeholder: 'Select Option',
      validations: { required: true },
      options: [
        { label: 'basic_monthly', value:'basic_monthly' },
        { label: 'enterprice_monthly', value:'enterprice_monthly' }
      ]
    },
    {
      type: 'dropdown',
      label: 'Plan Name',
      name: 'name',
      placeholder: 'Select Option',
      validations: { required: true },
      options: [
        { label: 'Basic', value:'Basic' },
        { label: 'Enterprice', value:'Enterprice' }
      ]
    },

    {
      type: 'dropdown',
      label: 'Auto Collect',
      name: 'auto_collect',
      placeholder: 'Select Option',
      validations: { required: true },
      options: [
        { label: 'True', value: true },
        { label: 'False', value: false }
      ]
    },
    {
      type: 'dropdown',
      label: 'End of Term',
      name: 'end_of_term',
      placeholder: 'Select Option',
      validations: { required: true },
      options: [
        { label: 'True', value: true },
        { label: 'False', value: false }
      ]
    },
    {
      type: 'text',
      label: 'Pament Terms',
      name: 'payment_terms',
      placeholder: 'Enter Pament Terms',
      validations: { required: true }
    },
    {
      type: 'text',
      label: 'Payment Terms Label',
      name: 'payment_terms_label',
      placeholder: 'Enter Payment Terms Label',
      validations: { required: true }
    },

  ]

  openModal() {
    this.isModalVisible = true;
  }

  handleCancel() {
    this.isModalVisible = false;
  }

  submitForm() {
    this.message.success('Issue sended to backend team');
    this.isModalVisible = false;
  }

  goToLogsStep(): void {
    this.currentStep = 1;
    this.fetchLogs();
  }

  goToTestStep(): void {
    this.currentStep = 2;
  }
  goToResolutionStep(): void {
    this.currentStep = 3;
  }

  previousStep(): void {
    if (this.currentStep > 0) {
      this.currentStep--;
    }
  }

  resetStep(): void {
    this.data = null;
    this.currentStep = 0;
  }

  resetAll(): void {
    this.currentStep = 0;
    this.data = null;
    this.logs = null;
    this.logsError = null;
    this.testResult = null;
    this.testForm.reset();
  }

  onFetchData(formValue: any): void {
    if (formValue) {
      const payload = formValue;
      this.isLoading = true;

      this.issueService.fetchSubscriptionData(payload).subscribe({
        next: (res) => {
          this.data = res;
          this.isLoading = false;
          this.message.success('Data fetched successfully!');
        },
        error: (error) => {
          this.isLoading = false;
          this.message.error('Failed to fetch data. Please try again.');
          console.error('Fetch error:', error);
        }
      });
    } else {
      this.message.error('Form data is not valid.');

    }
  }

  fetchLogs(): void {
    this.isLogsLoading = true;
    this.logsError = null;
    this.logs = null;

    this.issueService.fetchSubscriptionApiLogs().subscribe({
      next: (res) => {
        this.logs = res;
        this.isLogsLoading = false;
        this.message.success('Logs loaded successfully!');
      },
      error: (error) => {
        this.isLogsLoading = false;
        this.logsError = error.message || 'Failed to fetch logs. Please try again.';
        if (this.logsError) {
          this.message.error(this.logsError);
        }
        console.error('Logs error:', error);
      }
    });
  }

  refreshLogs(): void {
    this.fetchLogs();
  }

  onTestApi(formValue: any): void {
    if (formValue) {
      const payload = {
        card_id: formValue.card_id,
        exchange_rate:Number(formValue.exchange_rate),// convert to number
        plan: {
          plan_code: formValue.plan_code,
          name: formValue.name
        },
        auto_collect: formValue.auto_collect,
        end_of_term: formValue.end_of_term,
        payment_terms: formValue.payment_terms,
        payment_terms_label: formValue.payment_terms_label
      };
      console.log("test form value is :", payload)

      this.issueService.fetchSubscriptionTest(payload).subscribe({
        next: (res) => {
          this.testResult = res;
          this.isTestLoading = false;
          this.message.success('API test completed successfully!');
        },
        error: (error) => {
          this.isTestLoading = false;
          this.message.error('API test failed. Please check your request.');
          console.error('Test API error:', error);
        }
      });
    }
  }

  clearTestResult(): void {
    this.testResult = null;
  }
}
