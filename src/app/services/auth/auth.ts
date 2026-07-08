import { Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'ems_employee_id';

@Injectable({ providedIn: 'root' })
export class Auth {
    employeeId = signal<string | null>(localStorage.getItem(STORAGE_KEY));

    login(employeeId: string): void {
        localStorage.setItem(STORAGE_KEY, employeeId);
        this.employeeId.set(employeeId);
    }

    logout(): void {
        localStorage.removeItem(STORAGE_KEY);
        this.employeeId.set(null);
    }

    isLoggedIn(): boolean {
        return !!this.employeeId();
    }
}