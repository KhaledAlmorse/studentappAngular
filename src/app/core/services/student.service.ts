import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, map, Observable, switchMap, tap } from 'rxjs';
import { IStudent } from '../models/student.model';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/students';
  private readonly studentsSubject = new BehaviorSubject<IStudent[]>([]);

  readonly students$ = this.studentsSubject.asObservable();

  getCachedStudentById(id: number): IStudent | undefined {
    return this.studentsSubject.value.find((student) => student.id === id);
  }

  private refreshStudents(): Observable<IStudent[]> {
    return this.http.get<IStudent[]>(this.apiUrl).pipe(
      tap((students) => this.studentsSubject.next(students))
    );
  }

  getAll(): Observable<IStudent[]> {
    return this.refreshStudents();
  }

  getById(id: number): Observable<IStudent> {
    return this.http.get<IStudent>(`${this.apiUrl}/${id}`);
  }

  create(student: IStudent): Observable<IStudent> {
    return this.http.post<IStudent>(this.apiUrl, student).pipe(
      switchMap((createdStudent) =>
        this.refreshStudents().pipe(map(() => createdStudent))
      )
    );
  }

  update(id: number, student: IStudent): Observable<IStudent> {
    return this.http.put<IStudent>(`${this.apiUrl}/${id}`, student).pipe(
      switchMap((updatedStudent) =>
        this.refreshStudents().pipe(map(() => updatedStudent))
      )
    );
  }

  delete(id: number): Observable<any> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      switchMap(() => this.refreshStudents()),
      map(() => true)
    );
  }
}
