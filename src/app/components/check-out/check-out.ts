import { Component, signal } from '@angular/core';
import { AttendanceService } from '../../services/attendance';
import { Auth } from '../../services/auth/auth';
import { Attendance } from '../../models/attendance.model';

@Component({
  selector: 'app-check-out',
  standalone: true,
  templateUrl: './check-out.html',
  styleUrl: './check-out.css'
})
export class CheckOut {
  result = signal<Attendance | null>(null);
  error = signal<string | null>(null);

  constructor(
    private attendanceService: AttendanceService,
    private authService: Auth
  ) { }

  get employeeId(): string {
    return this.authService.employeeId() ?? '';
  }

  onCheckOut(): void {
    this.error.set(null);
    this.attendanceService.checkOut({ employeeId: this.employeeId }).subscribe({
      next: (res) => this.result.set(res),
      error: (err) => this.error.set(err.error?.message || 'Check-out failed')
    });
  }
}
