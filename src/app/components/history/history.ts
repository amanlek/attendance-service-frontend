import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs/operators';

import { AttendanceService } from '../../services/attendance';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './history.html',
  styleUrl: './history.css',
})
export class History {
  employeeId = signal('');

  records = signal<any[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private attendanceService: AttendanceService) {}

  loadHistory(): void {
    if (!this.employeeId().trim()) {
      this.error.set('Employee ID is required.');
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    this.attendanceService
      .getAttendanceHistory(this.employeeId())
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (history: any[]) => {
          this.records.set(history);
        },
        error: (err: any) => {
          this.error.set(
            err.error?.message ?? 'Could not load attendance history'
          );
        },
      });
  }
}