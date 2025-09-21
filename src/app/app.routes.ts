import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'course' },
    { path: 'courses', redirectTo: 'course', pathMatch: 'full' }, // alias opcional
    {
        path: 'courses',
        loadChildren: () => import('./courses/courses.routing').then(m => m.CoursesRoutes),
    },
    { path: '**', redirectTo: 'course' },
];
