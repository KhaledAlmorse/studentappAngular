import { Component, inject, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { IStudent } from '../../../core/models/student.model';
import { StudentService } from '../../../core/services/student.service';

@Component({
  standalone: true,
  imports: [ButtonModule, FormsModule, InputTextModule, RouterLink],
  templateUrl: './student-update.component.html',
  styleUrl: './student-update.component.css',
})
export class StudentUpdateComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly studentService = inject(StudentService);

  student: IStudent = {
    id: 0,
    name: '',
    age: 0,
  };

  originalStudent: IStudent = {
    id: 0,
    name: '',
    age: 0,
  };

  submitting = false;
  errorMessage = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (Number.isNaN(id)) {
      void this.router.navigate(['/students']);
      return;
    }

    const cachedStudent = this.studentService.getCachedStudentById(id);
    if (cachedStudent) {
      this.originalStudent = { ...cachedStudent };
      this.student = { ...cachedStudent };
    }

    this.studentService.getById(id).subscribe({
      next: (student) => {
        this.originalStudent = { ...student };
        this.student = { ...student };
      },
      error: () => {
        if (!cachedStudent) {
          void this.router.navigate(['/students']);
        }
      },
    });
  }

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    this.submitting = true;
    this.errorMessage = '';

    const id = Number(this.student.id);
    const payload: IStudent = {
      id,
      name: this.student.name.trim(),
      age: Number(this.student.age),
    };

    this.studentService.update(id, payload).subscribe({
      next: () => this.router.navigate(['/students']),
      error: (err) => {
        this.submitting = false;
        this.errorMessage = err.status === 0
          ? 'Cannot reach the API server. Make sure json-server is running on port 3000.'
          : `Update failed (${err.status}). Please try again.`;
      },
    });
  }
}
