import { Component, signal, computed } from '@angular/core';
import { AttendanceService } from '../../services/attendance';
import { Auth } from '../../services/auth/auth';
import { Attendance } from '../../models/attendance.model';
import { Card } from '../../components/card/card';

@Component({
  selector: 'app-check-out',
  standalone: true,
  imports: [Card],
  templateUrl: './check-out.html',
  styleUrl: './check-out.css'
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

  isDisabled = computed(() => this.submitting() || !!this.result());

  constructor(
    private attendanceService: AttendanceService,
    private authService: Auth
  ) { }

  get employeeId(): string {
    return this.authService.employeeId() ?? '';
  }

  onCheckOut(): void {
    this.error.set(null);
    this.submitting.set(true);

    this.attendanceService.checkOut({ employeeId: this.employeeId }).subscribe({
      next: (res) => {
        this.result.set(res);
        this.submitting.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Check-out failed. Please try again.');
        this.submitting.set(false);
      }
    });
  }
}