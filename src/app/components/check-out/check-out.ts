import { Component, computed, signal } from '@angular/core';
import { finalize } from 'rxjs/operators';

import { AttendanceService } from '../../services/attendance';
import { Auth } from '../../services/auth/auth';
import { Attendance } from '../../models/attendance.model';
import { Card } from '../../components/card/card';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-check-out',
  standalone: true,
  imports: [Card, FormsModule],
  templateUrl: './check-out.html',
  styleUrl: './check-out.css',
})
export class CheckOut {
  submitting = signal(false);
  result = signal<Attendance | null>(null);
  error = signal<string | null>(null);

  buttonLabel = computed(() => {
    if (this.submitting()) return 'Checking out...';
    if (this.result()) return 'Checked Out';
    return 'Check Out';
  });

  isDisabled = computed(() => this.submitting() || this.result() !== null);

  employeeId = signal('');

constructor(
  private attendanceService: AttendanceService
) {}

  onCheckOut(): void {
  if (!this.employeeId().trim()) {
    this.error.set('Employee ID is required.');
    return;
  }

  this.error.set(null);
  this.submitting.set(true);

  this.attendanceService
    .checkOut({ employeeId: this.employeeId() })
    .pipe(finalize(() => this.submitting.set(false)))
    .subscribe({
      next: (attendance: Attendance) => {
        this.result.set(attendance);
      },
      error: (err) => {
        this.error.set(
          err.error?.message ?? 'Check-out failed. Please try again.'
        );
      },
    });
}
}