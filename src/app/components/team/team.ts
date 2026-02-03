import { Component, signal, computed, ChangeDetectionStrategy, OnInit, ViewChild, TemplateRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

// Ng-Zorro Imports
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule, NzIconService } from 'ng-zorro-antd/icon';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzDrawerModule } from 'ng-zorro-antd/drawer';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzSwitchModule } from 'ng-zorro-antd/switch';
import { icons } from '../../shared/icons-provider';
import { TeamService, Member, Invited, Suspended, ActivityItem, ProfileUpdateRequest, DeactivateRequest, InvitationRequest } from '../../service/team.service'; 
import { finalize } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    NzTabsModule,
    NzInputModule,
    NzSelectModule,
    NzTableModule,
    NzBadgeModule,
    NzButtonModule,
    NzIconModule,
    NzTagModule,
    NzDrawerModule,
    NzDividerModule,
    NzGridModule,
    NzFormModule,
    NzSwitchModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './team.html',
  styleUrl: './team.css',
  providers: [NzMessageService, FormBuilder, NzModalService, TeamService]
})
export class Team implements OnInit {
  @ViewChild('inviteModalTemplate', { static: true })
  inviteModalTemplate!: TemplateRef<any>;

  // Services
  private teamService = inject(TeamService);
  private fb = inject(FormBuilder);
  private message = inject(NzMessageService);
  private modal = inject(NzModalService);
  private iconService = inject(NzIconService);

  // === State (Standard properties for ngModel binding) ===
  selectedTab: number = 0;
  searchText: string = '';
  filterRole: string = '';
  filterStatus: string = '';

  // === State (Signals) ===
  userDrawerVisible = signal(false);
  selectedUser = signal<Member | null>(null);
  visibleActivityCount = signal<number>(3);
  isLoading = signal(false);

  roles = ['Admin', 'Manager', 'Marketing', 'Finance', 'Project Manager', 'HR', 'Sales'];

  // === Data Signals ===
  members = signal<Member[]>([]);
  invited = signal<Invited[]>([]);
  suspended = signal<Suspended[]>([]);

  // Form Groups
  inviteForm: FormGroup;
  editProfileForm!: FormGroup;

  // === Computed State (Filtering) ===
  filteredMembers = computed(() => {
    const search = this.searchText.toLowerCase().trim();
    const role = this.filterRole;
    const status = this.filterStatus;
    const allMembers = this.members();

    return allMembers.filter(m => {
      const matchesSearch = !search || m.name.toLowerCase().includes(search) || m.email.toLowerCase().includes(search);
      const matchesRole = !role || m.role === role;
      const matchesStatus = !status || m.status === status;
      return matchesSearch && matchesRole && matchesStatus;
    });
  });

  // === Constructor ===
  constructor() {
    this.inviteForm = this.fb.group({
      name: [null, [Validators.required]],
      email: [null, [Validators.required, Validators.email]],
      role: [null, [Validators.required]],
      description: [null]
    });
    this.iconService.addIcon(...icons);
  }

  // === Lifecycle Methods ===
  ngOnInit(): void {
    this.loadAllData();
  }

  // === API Methods ===
  loadAllData(): void {
    this.isLoading.set(true);
    
    // Load internal members
    this.teamService.getInternalMembers().subscribe({
      next: (response) => {
        if (response.status === 'success') {
          // Ensure status is properly typed
          const typedMembers = response.data.map(member => ({
            ...member,
            status: member.status as 'Active' | 'Inactive'
          }));
          this.members.set(typedMembers);
        }
      },
      error: (error) => {
        this.message.error('Failed to load internal members');
        console.error('Error loading internal members:', error);
      }
    });

    // Load invited members
    this.teamService.getInvitedMembers().subscribe({
      next: (response) => {
        if (response.status === 'success') {
          // Ensure status is properly typed
          const typedInvited = response.data.map(invited => ({
            ...invited,
            status: invited.status as 'Pending' | 'Expired'
          }));
          this.invited.set(typedInvited);
        }
      },
      error: (error) => {
        this.message.error('Failed to load invited members');
        console.error('Error loading invited members:', error);
      }
    });

    // Load suspended members
    this.teamService.getSuspendedMembers().subscribe({
      next: (response) => {
        if (response.status === 'success') {
          // Ensure status is properly typed
          const typedSuspended = response.data.map(suspended => ({
            ...suspended,
            status: suspended.status as 'Pending' | 'Expired'
          }));
          this.suspended.set(typedSuspended);
        }
      },
      error: (error) => {
        this.message.error('Failed to load suspended members');
        console.error('Error loading suspended members:', error);
      },
      complete: () => {
        this.isLoading.set(false);
      }
    });
  }

  // === Helper Methods ===
  getRoleColor(role: string): string {
    const colorMap: { [key: string]: string } = {
      Admin: 'red',
      Manager: 'blue',
      Marketing: 'green',
      Finance: 'orange',
      HR: 'purple',
      'Project Manager': 'cyan',
      Sales: 'geekblue'
    };
    return colorMap[role] || 'default';
  }

  getVisibleActivities(activities: ActivityItem[]): ActivityItem[] {
    return activities.slice(0, this.visibleActivityCount());
  }

  viewAllActivities(): void {
    const user = this.selectedUser();
    if (user) {
      this.visibleActivityCount.set(user.activityLog.length);
    }
  }

  private resetActivityView(): void {
    this.visibleActivityCount.set(3);
  }

  // === Profile Management ===
  openUserDrawer(user: Member): void {
    this.selectedUser.set(user);
    this.userDrawerVisible.set(true);
    this.resetActivityView();

    // Initialize the edit form
    this.editProfileForm = this.fb.group({
      name: [user.name, [Validators.required]],
      email: [user.email, [Validators.required, Validators.email]],
      role: [user.role, [Validators.required]],
    });
  }

  closeUserDrawer(): void {
    this.userDrawerVisible.set(false);
    this.selectedUser.set(null);
  }

  saveProfileChanges(): void {
    const user = this.selectedUser();
    if (!user || this.editProfileForm.invalid) return;

    const formValue = this.editProfileForm.value;
    const profileData: ProfileUpdateRequest = {
      email: user.email, // Keep original email as identifier
      name: formValue.name,
      role: formValue.role
    };

    this.teamService.updateProfile(profileData).subscribe({
        next: (response) => {
          if (response.success) {
            this.message.success(response.message);
          } else {
            this.message.error('Failed to update profile');
          }
        },
        error: (error) => {
          console.error('Error updating profile:', error);
          this.message.error('Failed to update profile. Please try again.');
        }
      });
  }

  deactivateAccount(user: Member): void {
    const deactivateData: DeactivateRequest = {
      email: user.email,
      name: user.name,
      role: user.role
    };

    const action = user.status === 'Active' ? 'deactivate' : 'activate';
    const modalTitle = user.status === 'Active' ? 'Deactivate Account' : 'Activate Account';
    const modalContent = user.status === 'Active' 
      ? `Are you sure you want to deactivate ${user.name}'s account?`
      : `Are you sure you want to activate ${user.name}'s account?`;

    this.modal.confirm({
      nzTitle: modalTitle,
      nzContent: modalContent,
      nzOkText: 'Yes',
      nzOkType: 'primary',
      nzOkDanger: user.status === 'Active',
      nzCancelText: 'No',
      nzOnOk: () => {
        this.teamService.deactivateAccount(deactivateData).subscribe({
          next: (response) => {
            if (response.success) {
              this.message.success(response.message);
              
              const newStatus: 'Active' | 'Inactive' = user.status === 'Active' ? 'Inactive' : 'Active';
              
            } else {
              this.message.error('Failed to update account status');
            }
          },
          error: (error) => {
            console.error('Error updating account status:', error);
            this.message.error('Failed to update account status. Please try again.');
          }
        });
      }
    });
  }

  getInitials(name: string): string {
    return name.split(' ')
      .filter(part => part.length > 0)
      .map(part => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }

  // === Invite Modal Methods ===
  openInviteModal(): void {
    const modalRef = this.modal.create({
      nzTitle: 'Invite New Member',
      nzContent: this.inviteModalTemplate,
      nzWidth: 480,
      nzFooter: [
        {
          label: 'Cancel',
          onClick: () => {
            this.inviteForm.reset();
            modalRef.destroy();
          },
          type: 'default'
        },
        {
          label: 'Send Invitation',
          type: 'primary',
          disabled: () => this.inviteForm.invalid,
          onClick: () => {
            if (this.inviteForm.valid) {
              this.submitInvite();
              modalRef.destroy();
            }
          }
        }
      ],
      nzOnCancel: () => {
        this.inviteForm.reset();
      }
    });
  }

  submitInvite(): void {
    if (this.inviteForm.invalid) return;

    const formValue = this.inviteForm.value;
    const invitationData: InvitationRequest = {
      email: formValue.email,
      name: formValue.name,
      role: formValue.role,
      description: formValue.description || ''
    };

    this.isLoading.set(true);
    this.teamService.sendInvitation(invitationData).subscribe({
        next: (response) => {
          if (response.success) {
            this.message.success(response.message);
           
          } else {
            this.message.error('Failed to send invitation');
          }
        },
        error: (error) => {
          console.error('Error sending invitation:', error);
          this.message.error('Failed to send invitation. Please try again.');
        }
      });
  }
}