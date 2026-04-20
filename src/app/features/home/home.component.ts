import { Component } from '@angular/core';
import { map } from 'rxjs';
import { StudentsService } from '../../core/services/students.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  readonly students$ = this.studentsService.students$;

  readonly summary$ = this.students$.pipe(
    map((students) => {
      const activeCount = students.filter((student) => student.isActive).length;
      const avgGpa = students.length
        ? (
            students.reduce((sum, student) => sum + student.GPA, 0) /
            students.length
          ).toFixed(2)
        : '0.00';

      return {
        totalStudents: students.length,
        activeStudents: activeCount,
        inactiveStudents: students.length - activeCount,
        averageGpa: avgGpa,
      };
    }),
  );

  constructor(private readonly studentsService: StudentsService) {}
}
