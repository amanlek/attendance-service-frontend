import { Component, signal, computed } from '@angular/core';
import { Card } from '../../components/card/card';
import { AttendanceService } from '../../services/attendance';
import { Auth } from '../../services/auth/auth';
import { Attendance } from '../../models/attendance.model';

@Component({
  selector: 'app-check-in',
  standalone: true,
  imports: [Card],
  templateUrl: './check-in.html',
  styleUrl: './check-in.css'
})
export class CheckIn {
  submitting = signal(false);
  result = signal<Attendance | null>(null);
  error = signal<string | null>(null);

  buttonLabel = computed(() => {
    if (this.submitting()) return 'Checking in...';
    if (this.result()) return 'Checked In';
    return 'Check In';
  });

  isDisabled = computed(() => this.submitting() || !!this.result());

  constructor(
    private attendanceService: AttendanceService,
    private authService: Auth
  ) { }

  get employeeId(): string {
    return this.authService.employeeId() ?? '';
  }

  onCheckIn(): void {
    this.error.set(null);
    this.submitting.set(true);

    this.attendanceService.checkIn({ employeeId: this.employeeId }).subscribe({
      next: (res : any) => {
        this.result.set(res);
        this.submitting.set(false);
      },
      error: (err : any) => {
        this.error.set(err.error?.message || 'Check-in failed. Please try again.');
        this.submitting.set(false);
      }
    });
  }
}