import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Attendance } from '../models/attendance.model';

@Injectable({
  providedIn: 'root',
})
export class AttendanceService {
  private readonly http = inject(HttpClient);

  // Change this to your backend URL
  private readonly apiUrl = 'http://localhost:8081/attendance';

  /**
   * GET /attendance
   */
  getAllAttendance(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  /**
   * POST /attendance
   */
  createAttendance(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  /**
   * POST /attendance/checkin
   */
  checkIn(body: { employeeId: string }): Observable<Attendance> {
  return this.http.post<Attendance>(
    `${this.apiUrl}/checkin`,
    body
  );
}

  /**
   * POST /attendance/checkout
   */
  checkOut(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/checkout`, data);
  }

  /**
   * GET /attendance/test
   */
  testApi(): Observable<any> {
    return this.http.get(`${this.apiUrl}/test`);
  }

  /**
   * GET /attendance/monthly/{employeeId}
   */
  getMonthlyAttendance(
  employeeId: string,
  month: number,
  year: number
): Observable<any> {
  return this.http.get(
    `${this.apiUrl}/monthly/${employeeId}?month=${month}&year=${year}`
  );
}

  /**
   * GET /attendance/history/{employeeId}
   */
  getAttendanceHistory(employeeId: number | string): Observable<any> {
    return this.http.get(`${this.apiUrl}/history/${employeeId}`);
  }

  /**
   * GET /attendance/employee/{employeeId}
   */
  getEmployeeAttendance(employeeId: number | string): Observable<any> {
    return this.http.get(`${this.apiUrl}/employee/${employeeId}`);
  }

  /**
   * DELETE /attendance/{id}
   */
  deleteAttendance(id: number | string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}