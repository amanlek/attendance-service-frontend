import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AttendanceService } from '../../services/attendance';
import { Attendance } from '../../models/attendance.model';
import { Auth } from '../../services/auth/auth';

@Component({
  selector: 'app-check-in',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './check-in.html',
  styleUrl: './check-in.css'
})
export class CheckIn {
  result = signal<Attendance | null>(null);
  error = signal<string | null>(null);

  constructor(
    private attendanceService: AttendanceService,
    private authService: Auth
  ) {}

  get employeeId(): string {
    return this.authService.employeeId() ?? '';
  }

  onCheckIn(): void {
    this.error.set(null);
    this.attendanceService.checkIn({ employeeId: this.employeeId }).subscribe({
      next: (res) => this.result.set(res),
      error: (err) => this.error.set(err.error?.message || 'Check-in failed')
    });
  }
}