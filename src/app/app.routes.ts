import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { CheckIn } from './components/check-in/check-in';
import { CheckOut } from './components/check-out/check-out';
import { History } from './components/history/history';
import { MonthlyReport } from './components/monthly-report/monthly-report';


// export const routes: Routes = [
//     { path: '', component: Dashboard },
//     { path: 'checkin', component: CheckIn, canActivate: [authGuard] },
//     { path: 'checkout', component: CheckOut, canActivate: [authGuard] },
//     { path: 'history', component: History, canActivate: [authGuard] },
//     { path: 'monthly-report', component: MonthlyReport, canActivate: [authGuard] },
//     { path: '**', redirectTo: '' }
// ];

export const routes: Routes = [
    { path: '', component: Dashboard },
    { path: 'checkin', component: CheckIn },
    { path: 'checkout', component: CheckOut },
    { path: 'history', component: History },
    { path: 'monthly-report', component: MonthlyReport },
    { path: '**', redirectTo: '' }
];