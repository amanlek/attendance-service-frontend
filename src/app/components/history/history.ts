import { Component, OnInit, signal } from '@angular/core';
import { AttendanceService } from '../../services/attendance';
import { Auth } from '../../services/auth/auth';
import { Attendance } from '../../models/attendance.model';

@Component({
  selector: 'app-history',
  standalone: true,
  templateUrl: './history.html',
  styleUrl: './history.css'
})
export class History implements OnInit {
  records = signal<Attendance[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(
    private attendanceService: AttendanceService,
    private authService: Auth
  ) { }

  get employeeId(): string {
    return this.authService.employeeId() ?? '';
  }

  ngOnInit(): void {
    this.loading.set(true);
    this.attendanceService.getHistory(this.employeeId).subscribe({
      next: (res) => {
        this.records.set(res);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load attendance history');
        this.loading.set(false);
      }
    });
  }
}