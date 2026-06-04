import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { StudentService } from '../../../core/services/student.service';

@Component({
  standalone: true,
  imports: [AsyncPipe, ButtonModule, RouterLink, TableModule],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css',
})
export class StudentListComponent {
  private readonly studentService = inject(StudentService);

  readonly students$ = this.studentService.students$;

  deleteStudent(id: number): void {
    this.studentService.delete(id).subscribe();
  }
}
