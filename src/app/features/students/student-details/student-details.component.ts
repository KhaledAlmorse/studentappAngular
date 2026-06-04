import { AsyncPipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { map, Observable } from 'rxjs';
import { IStudent } from '../../../core/models/student.model';
import { StudentService } from '../../../core/services/student.service';

@Component({
  standalone: true,
  imports: [AsyncPipe, ButtonModule, CardModule, RouterLink],
  templateUrl: './student-details.component.html',
  styleUrl: './student-details.component.css',
})
export class StudentDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly studentService = inject(StudentService);

  student$?: Observable<IStudent | undefined>;
  private studentId = 0;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (Number.isNaN(id)) return;

    this.studentId = id;

    this.student$ = this.studentService.students$.pipe(
      map((students) => students.find((s) => s.id == id))
    );

    this.studentService.getAll().subscribe();
  }
}
