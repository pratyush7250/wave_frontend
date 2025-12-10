import { Component, signal, computed, ChangeDetectionStrategy, OnInit, ViewChild, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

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

interface ActivityItem {
    type: 'comment' | 'status' | 'file';
    actor: string;
    details: string;
    date: string;
    statusChange?: { from: string; to: string };
    tag?: string;
}

interface UserPermissions {
    key: string;
    name: string;
    description: string;
    value: boolean;
}

interface Member {
    name: string;
    email: string;
    role: string;
    status: 'Active' | 'Inactive';
    activity: string;
    profile: string;
    permissions: UserPermissions[]; // Centralized Permission
    activityLog: ActivityItem[]; // Centralized Activity Log
}

interface Invited {
    name: string;
    email: string;
    role: string;
    inviteDate: string;
    status: 'Pending' | 'Expired';
    profile: string;
    description: string;
}

interface Suspended {
    name: string;
    email: string;
    role: string;
    date: string;
    profile: string;
    status: 'Pending' | 'Expired';
}

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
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
    providers: [NzMessageService, FormBuilder, NzModalService]
})
export class Team implements OnInit {
    @ViewChild('inviteModalTemplate', { static: true })
    inviteModalTemplate!: TemplateRef<any>;

    // === State (Standard properties for ngModel binding) ===
    selectedTab: number = 0;
    searchText: string = '';
    filterRole: string = '';
    filterStatus: string = '';

    // === State (Signals) ===
    userDrawerVisible = signal(false);
    selectedUser = signal<Member | null>(null);
    visibleActivityCount = signal<number>(3); // State to control visible activities

    roles = ['Admin', 'Manager', 'Marketing', 'Finance', 'Project Manager', 'HR', 'Sales'];

    // --- Permissions Logic ---
    private getBasePermissions(role: string): UserPermissions[] {
        const allPermissions: UserPermissions[] = [
            { key: 'view_all_deals', name: 'View All Deals', description: 'Can see deals across all teams.', value: false },
            { key: 'manage_users', name: 'Manage Users', description: 'Can invite, edit, and suspend members.', value: false },
            { key: 'edit_settings', name: 'Edit System Settings', description: 'Can modify global configuration settings.', value: false },
            { key: 'access_hr_data', name: 'Access HR Data', description: 'Can view and edit employee records.', value: false },
            { key: 'create_reports', name: 'Create Financial Reports', description: 'Can generate and export reports.', value: false },
        ];

        switch (role) {
            case 'Admin':
                return allPermissions.map(p => ({ ...p, value: true }));
            case 'Manager':
                return allPermissions.map(p => ({
                    ...p,
                    value: ['view_all_deals', 'manage_users'].includes(p.key)
                }));
            case 'HR':
                return allPermissions.map(p => ({
                    ...p,
                    value: p.key === 'access_hr_data'
                }));
            case 'Finance':
                return allPermissions.map(p => ({
                    ...p,
                    value: p.key === 'create_reports'
                }));
            default:
                return allPermissions.map(p => ({ ...p, value: false }));
        }
    }

    // --- Mock Activity Logs ---
    private createActivityLog(name: string): ActivityItem[] {
        return [
            { type: 'comment', actor: 'Eleanor Pena', details: `tagged ${name} in a comment`, date: 'Today 12:00 PM', tag: 'Accepted' },
            { type: 'status', actor: 'Eleanor Pena', details: 'shared deal progress', date: 'Today 12:00 PM', statusChange: { from: 'New', to: 'In progress' } },
            { type: 'file', actor: 'Eleanor Pena', details: 'commented on Documents update', date: 'Today 12:00 PM' },
            { type: 'status', actor: name, details: 'changed own status to Active', date: '29-11-2025' },
            { type: 'file', actor: name, details: 'uploaded 3 new contracts', date: '28-11-2025' },
            { type: 'comment', actor: 'Pratyush Mohanty', details: `assigned a new task to ${name}`, date: '27-11-2025' },
        ];
    }

    // --- Main Members Data (Centralized JSON structure) ---
    members = signal<Member[]>([
        {
            name: 'Pratyush Mohanty', profile: 'https://placehold.co/100x100/93c5fd/1e3a8a?text=PM', email: 'pm@gmail.com', role: 'Admin', status: 'Active', activity: '27-11-2025',
            permissions: this.getBasePermissions('Admin'),
            activityLog: this.createActivityLog('Pratyush Mohanty'),
        },
        {
            name: 'Ananya Pattnaik', profile: 'https://placehold.co/100x100/fbcfe8/9d174d?text=AP', email: 'rs@gmail.com', role: 'Project Manager', status: 'Inactive', activity: '21-11-2025',
            permissions: this.getBasePermissions('Project Manager'),
            activityLog: this.createActivityLog('Ananya Pattnaik'),
        },
        {
            name: 'Smruti Ranjan', profile: 'https://placehold.co/100x100/d8b4fe/581c87?text=SR', email: 'kd@gmail.com', role: 'Marketing', status: 'Active', activity: '24-11-2025',
            permissions: this.getBasePermissions('Marketing'),
            activityLog: this.createActivityLog('Smruti Ranjan'),
        },
        {
            name: 'Kunal Dash', profile: 'https://placehold.co/100x100/fde68a/92400e?text=KD', email: 'sd@gmail.com', role: 'Finance', status: 'Active', activity: '29-11-2025',
            permissions: this.getBasePermissions('Finance'),
            activityLog: this.createActivityLog('Kunal Dash'),
        }
    ]);

    invited = signal<Invited[]>([
        { name: 'Prayush Mohanty', profile: 'https://placehold.co/100x100/fecaca/991b1b?text=PM', email: 'psharma@gmail.com', role: 'HR', inviteDate: '25-11-2025', status: 'Pending', description: 'Initial invite sent' },
        { name: 'Smruti Ranjan', profile: 'https://placehold.co/100x100/d8b4fe/581c87?text=SR', email: 'vjena@gmail.com', role: 'Sales', inviteDate: '20-11-2025', status: 'Expired', description: 'Invite expired, needs resend' }
    ]);

    suspended = signal<Suspended[]>([
        { name: 'Ananya Pattnaik', profile: 'https://placehold.co/100x100/fbcfe8/9d174d?text=AP', email: 'rahul@gmail.com', role: 'Marketing', date: '17-11-2025', status: 'Pending' }
    ]);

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
    constructor(private fb: FormBuilder, private message: NzMessageService, private modal: NzModalService, private iconService: NzIconService) {
        this.inviteForm = this.fb.group({
            name: [null, [Validators.required]],
            email: [null, [Validators.required, Validators.email]],
            role: [null, [Validators.required]],
            description: [null]
        });
        this.iconService.addIcon(...icons);
    }


    // === Methods ===

    getRoleColor(role: string): string {
        return {
            Admin: 'red',
            Manager: 'blue',
            Marketing: 'green',
            Finance: 'orange',
            HR: 'purple',
            'Project Manager': 'cyan',
            Sales: 'geekblue'
        }[role] || 'default';
    }

    // --- Activity Log Methods ---
    getVisibleActivities(activities: ActivityItem[]): ActivityItem[] {
        return activities.slice(0, this.visibleActivityCount());
    }

    viewAllActivities(): void {
        const user = this.selectedUser();
        if (user) {
            this.visibleActivityCount.set(user.activityLog.length);
        }
    }
    
    // Resets activity count when opening a new user or closing the drawer
    private resetActivityView(): void {
        this.visibleActivityCount.set(3);
    }

    // This method is now unused but kept for compatibility, we return an empty string since icons are removed.
    getTimelineIcon(type: ActivityItem['type']): string {
        switch (type) {
            case 'comment':
                return 'message';
            case 'status':
                return 'sync';
            case 'file':
                return 'file-text';
            default:
                return 'star';
        }
    }

    // --- Profile Management ---

    openUserDrawer(user: Member): void {
        this.selectedUser.set(user);
        this.userDrawerVisible.set(true);
        this.resetActivityView(); // Reset activity view when opening new user

        // Initialize the edit form when the drawer opens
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
        if (this.editProfileForm.valid) {
            const formValue = this.editProfileForm.value;
            const currentUser = this.selectedUser();

            if (!currentUser) return;

            const emailConflict = this.members().some(
                m => m.email.toLowerCase() === formValue.email.toLowerCase() && m.email !== currentUser.email
            );

            if (emailConflict) {
                this.message.error('Email already in use by another internal member.');
                return;
            }

            const newPermissions = this.getBasePermissions(formValue.role); // Recalculate permissions based on new role

            const updatedUser: Member = {
                ...currentUser,
                name: formValue.name,
                email: formValue.email,
                role: formValue.role,
                permissions: newPermissions,
                profile: currentUser.name !== formValue.name
                    ? `https://placehold.co/100x100/93c5fd/1e3a8a?text=${this.getInitials(formValue.name)}`
                    : currentUser.profile
            };

            this.members.update(currentMembers => {
                return currentMembers.map(m =>
                    m.email === currentUser.email ? updatedUser : m
                );
            });

            this.selectedUser.set(updatedUser);

            this.editProfileForm.markAsPristine();
            this.message.success('Profile updated successfully! Permissions and Avatar recalculated.');
        } else {
            this.message.error('Please check the form for errors.');
        }
    }

    toggleUserStatus(user: Member): void {
        const newStatus: 'Active' | 'Inactive' = user.status === 'Active' ? 'Inactive' : 'Active';

        this.members.update(currentMembers => {
            return currentMembers.map(m =>
                m.email === user.email ? { ...m, status: newStatus } : m
            );
        });

        this.selectedUser.update(currentUser => {
            if (currentUser && currentUser.email === user.email) {
                return { ...currentUser, status: newStatus };
            }
            return currentUser;
        });

        this.message.info(`User ${user.name} status changed to: ${newStatus}`);
    }

    getInitials(name: string): string {
        return name.split(' ')
            .filter(part => part.length > 0)
            .map(part => part[0])
            .slice(0, 2)
            .join('')
            .toUpperCase();
    }

    // --- Invite Modal Methods (Unchanged) ---
    openInviteModal(): void {
        const modalRef = this.modal.create({
            nzTitle: 'Invite New Member',
            nzContent: this.inviteModalTemplate,
            nzWidth: 480,
            nzFooter: [
                {
                    label: 'Cancel',
                    onClick: () => modalRef.destroy(),
                    type: 'default'
                },
                {
                    label: 'Send Invitation',
                    type: 'primary',
                    disabled: () => this.inviteForm.invalid,
                    onClick: () => {
                        this.submitInvite();
                        if (this.inviteForm.valid) {
                            modalRef.destroy();
                        }
                    }
                }
            ]
        });
    }

    submitInvite(): void {
        if (this.inviteForm.valid) {
            const formValue = this.inviteForm.value;

            const existingMember = [...this.members(), ...this.invited()].find(
                m => m.email.toLowerCase() === formValue.email.toLowerCase()
            );

            if (existingMember) {
                this.message.warning(`Member with email ${formValue.email} already exists or is invited.`);
                return;
            }

            const newInvite: Invited = {
                name: formValue.name,
                email: formValue.email,
                role: formValue.role,
                description: formValue.description || '',
                inviteDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '-'),
                status: 'Pending',
                profile: `https://placehold.co/100x100/93c5fd/1e3a8a?text=${this.getInitials(formValue.name)}`
            };

            this.invited.update(currentInvited => [newInvite, ...currentInvited]);

            this.message.success(`Invitation sent to ${newInvite.name} successfully!`);
            this.inviteForm.reset();
            this.selectedTab = 1;

        } else {
            Object.values(this.inviteForm.controls).forEach(control => {
                if (control.invalid) {
                    control.markAsDirty();
                    control.updateValueAndValidity({ onlySelf: true });
                }
            });
            this.message.error('Please check the form for errors.');
        }
    }

    ngOnInit(): void { }
}