import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Card } from '../../components/card/card';
import { AttendanceService } from '../../services/attendance';
import { Attendance } from '../../models/attendance.model';

@Component({
  selector: 'app-check-in',
  standalone: true,
  imports: [Card, FormsModule],
  templateUrl: './check-in.html',
  styleUrl: './check-in.css',
})
export class CheckIn {
  employeeId = signal('');

  submitting = signal(false);
  result = signal<Attendance | null>(null);
  error = signal<string | null>(null);

  buttonLabel = computed(() => {
    if (this.submitting()) return 'Checking in...';
    if (this.result()) return 'Checked In';
    return 'Check In';
  });

  isDisabled = computed(
    () => this.submitting() || !this.employeeId().trim() || this.result() !== null
  );

  constructor(private attendanceService: AttendanceService) {}

  onCheckIn(): void {
    if (!this.employeeId().trim()) {
      this.error.set('Employee ID is required.');
      return;
    }

    this.error.set(null);
    this.submitting.set(true);

    this.attendanceService
      .checkIn({ employeeId: this.employeeId() })
      .subscribe({
        next: (attendance: Attendance) => {
          this.result.set(attendance);
          this.submitting.set(false);
        },
        error: (err) => {
          this.error.set(
            err.error?.message ?? 'Check-in failed. Please try again.'
          );
          this.submitting.set(false);
        },
      });
  }
}