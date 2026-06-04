import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { StudentService } from '../../../core/services/student.service';
import { IStudent } from '../../../core/models/student.model';

@Component({
  standalone: true,
  imports: [ButtonModule, FormsModule, InputTextModule, RouterLink],
  templateUrl: './student-add.component.html',
  styleUrl: './student-add.component.css',
})
export class StudentAddComponent {
  private readonly studentService = inject(StudentService);
  private readonly router = inject(Router);

  student: IStudent = {
    id: 0,
    name: '',
    age: 0,
  };

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    const payload: IStudent = {
      id: Number(this.student.id),
      name: this.student.name.trim(),
      age: Number(this.student.age),
    };

    this.studentService.create(payload).subscribe({
      next: () => this.router.navigate(['/students']),
    });
  }
}
