import { Routes } from '@angular/router';
import { ClassListComponent } from './features/classes/class-list/class-list.component';
import { ClassDetailComponent } from './features/classes/class-detail/class-detail.component';
import { ClassCreateComponent } from './features/classes/class-create/class-create.component';
import { ClassManageComponent } from './features/classes/class-manage/class-manage.component';
import { StudentDetailComponent } from './features/students/student-detail/student-detail.component';

export const routes: Routes = [
  { path: 'classes', component: ClassListComponent },
  { path: 'classes/create', component: ClassCreateComponent },
  { path: 'classes/:code', component: ClassDetailComponent },
  { path: 'classes/:code/manage', component: ClassManageComponent },

  { 
    path: 'students', 
    loadComponent: () =>
      import('./features/students/student-list/student-list.component')
        .then(m => m.StudentListComponent)
  },
  {
    path: 'students/:code', component: StudentDetailComponent
  },

  { 
    path: 'teachers', 
    loadComponent: () =>
      import('./features/teachers/teacher-list/teacher-list.component')
        .then(m => m.TeacherListComponent)
  },

  { path: '', redirectTo: 'classes', pathMatch: 'full' }
];