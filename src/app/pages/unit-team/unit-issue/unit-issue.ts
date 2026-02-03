import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IssueService } from '../../../service/issue.service';
import { StepOne } from '../../../components/step-one/step-one'; 
import { StepTwo } from '../../../components/step-two/step-two'; 

// NG-ZORRO Modules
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
  selector: 'app-issue',
  standalone: true,
  templateUrl: './unit-issue.html',
  styleUrls: ['./unit-issue.css'],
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
  ]
})
export class UnitIssue {
  currentStep: number = 0;

  // Forms
  testForm: FormGroup;

  // Data
  data: any = null;
  logs: any = null;
  logsError: string | null = null;
  testResult: any = null;

  // Loading states
  isLoading: boolean = false;
  isLogsLoading: boolean = false;
  isTestLoading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private issueService: IssueService,
    private message: NzMessageService
  ) {
    // Initialize fetch form


    // Initialize test form
    this.testForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      organization: ['', Validators.required],
      team: ['', Validators.required],
      role: ['', Validators.required]
    });
  }
  isModalVisible = false;

  // Status Code dropdown options
  statusCodes = [200, 201, 400, 401, 403, 404, 500, 502, 503];

  //Investigation Form Schema
  formSchema = [
    {
      type: 'text',
      label: 'Unit ID',
      name: 'unitId',
      placeholder: 'Enter Unit ID',
      validations: { required: true }
    },
    {
      type: 'text',
      label: 'New Unit ID',
      name: 'newUnitId',
      placeholder: 'Enter Unit ID',
      validations: { required: true }
    },
    {
      type: 'text',
      label: 'User ID',
      name: 'userId',
      placeholder: 'Enter User ID',
      validations: { required: true }
    }
  ];

  //Test Form Schema
  testformSchema = [
    {
      type: 'email',
      label: 'Email Address',
      name: 'email',
      placeholder: 'Enter Email Address',
      validations: { required: true }
    },
    {
      type: 'text',
      label: 'Organization ID',
      name: 'organization',
      placeholder: 'Enter Organization ID',
      validations: { required: true }
    },
    {
      type: 'text',
      label: 'Team Name',
      name: 'team',
      placeholder: 'Enter Team Name',
      validations: { required: true }
    },
    {
      type: 'dropdown',
      label: 'Role',
      name: 'role',
      placeholder: 'Select Role',
      validations: { required: true },
      options: [
        { label: 'Admin', value: 'Admin' },
        { label: 'Super Admin', value: 'Super Admin' }
      ]
    }
  ];

  // Form Model
  form = {
    endpoint: '',
    status_code: null,
    response_time: null,
    error_message: ''
  };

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

  // Step Navigation
  goToLogsStep(): void {
    this.currentStep = 1;
    this.fetchLogs();
  }

  goToTestStep(): void {
    this.currentStep = 2;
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
    this.testForm.reset({
      email: 'webinars@e.lucid.co',
      organization: 'Unit_Id',
      team: 'team-name',
      role: 'member'
    });
  }

  // Step 1: Fetch Data
  onFetchData(formValue: any): void {
    if (formValue) {
      const payload = formValue;
      this.isLoading = true;

      this.issueService.fetchRelationship(payload).subscribe({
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
    }
  }

  // Step 2: Fetch Logs (automatically called when entering step 2)
  fetchLogs(): void {
    this.isLogsLoading = true;
    this.logsError = null;
    this.logs = null;

    this.issueService.fetchApiLogs().subscribe({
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

  // Refresh logs manually
  refreshLogs(): void {
    this.fetchLogs();
  }



  // Step 3: Test API
  onTestApi(formValue: any): void {
    if (formValue) {
      const payload = formValue;

      this.issueService.fetchTestResult(payload).subscribe({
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