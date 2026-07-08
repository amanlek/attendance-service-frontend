import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Attendance, CheckInRequest, CheckOutRequest, MonthlyReport } from '../models/attendance.model';

@Injectable({ providedIn: 'root' })
export class AttendanceService {
    private baseUrl = environment.apiUrl;

    constructor(private http: HttpClient) { }

    // CRUD
    getAll(): Observable<Attendance[]> {
        return this.http.get<Attendance[]>(this.baseUrl);
    }

    getById(id: string): Observable<Attendance> {
        return this.http.get<Attendance>(`${this.baseUrl}/${id}`);
    }

    create(attendance: Attendance): Observable<Attendance> {
        return this.http.post<Attendance>(this.baseUrl, attendance);
    }

    update(id: string, attendance: Attendance): Observable<Attendance> {
        return this.http.put<Attendance>(`${this.baseUrl}/${id}`, attendance);
    }

    delete(id: string): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }

    // Check-in / Check-out
    checkIn(request: CheckInRequest): Observable<Attendance> {
        return this.http.post<Attendance>(`${this.baseUrl}/checkin`, request);
    }

    checkOut(request: CheckOutRequest): Observable<Attendance> {
        return this.http.post<Attendance>(`${this.baseUrl}/checkout`, request);
    }

    // History
    getHistory(employeeId: string): Observable<Attendance[]> {
        return this.http.get<Attendance[]>(`${this.baseUrl}/history/${employeeId}`);
    }

    // Monthly Report
    getMonthlyReport(employeeId: string, month: number, year: number): Observable<MonthlyReport> {
        return this.http.get<MonthlyReport>(
            `${this.baseUrl}/monthly/${employeeId}?month=${month}&year=${year}`
        );
    }
}