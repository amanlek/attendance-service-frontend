import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs/operators';

import { AttendanceService } from '../../services/attendance';

@Component({
  selector: 'app-monthly-report',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './monthly-report.html',
  styleUrl: './monthly-report.css',
})
export class MonthlyReport {
  employeeId = signal('');
  month = signal(new Date().getMonth() + 1);
  year = signal(new Date().getFullYear());

  loading = signal(false);
  report = signal<any>(null);
  error = signal<string | null>(null);

  constructor(private attendanceService: AttendanceService) {}

  loadMonthlyReport(): void {
    if (!this.employeeId().trim()) {
      this.error.set('Employee ID is required.');
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    this.attendanceService
      .getMonthlyAttendance(
        this.employeeId(),
        this.month(),
        this.year()
      )
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (data: any) => {
          this.report.set(data);
        },
        error: (err: any) => {
          this.error.set(
            err.error?.message ?? 'Failed to load monthly report.'
          );
        },
      });
  }
}