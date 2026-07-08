export interface Attendance {
    id?: string;
    employeeId: string;
    date: string;
    checkInTime?: string;
    checkOutTime?: string;
    workingHours?: string;
    status: 'PRESENT' | 'ABSENT' | string;
}

export interface CheckInRequest {
    employeeId: string;
}

export interface CheckOutRequest {
    employeeId: string;
}

export interface MonthlyReport {
    employeeId: string;
    month: number;
    year: number;
    presentDays: number;
    absentDays: number;
    totalWorkingDays: number;
    totalWorkingHours: string;
    overtimeHours: string;
}