import { Routes } from '@angular/router';
import { StudentAddComponent } from './student-add/student-add.component';
import { StudentDetailsComponent } from './student-details/student-details.component';
import { StudentListComponent } from './student-list/student-list.component';
import { StudentUpdateComponent } from './student-update/student-update.component';

export const STUDENT_ROUTES: Routes = [
  {
    path: '',
    component: StudentListComponent,
  },
  {
    path: 'add',
    component: StudentAddComponent,
  },
  {
    path: 'details/:id',
    component: StudentDetailsComponent,
  },
  {
    path: 'edit/:id',
    component: StudentUpdateComponent,
  },
];
