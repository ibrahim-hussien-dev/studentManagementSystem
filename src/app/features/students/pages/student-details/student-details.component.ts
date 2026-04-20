import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { filter, map, switchMap } from 'rxjs';
import { StudentsService } from '../../../../core/services/students.service';

@Component({
  selector: 'app-student-details',
  templateUrl: './student-details.component.html',
  styleUrls: ['./student-details.component.css'],
})
export class StudentDetailsComponent {
  readonly student$ = this.route.paramMap.pipe(
    map((params) => Number(params.get('id'))),
    filter((id) => !Number.isNaN(id)),
    switchMap((id) => this.studentsService.getStudentById(id)),
  );

  constructor(
    private readonly route: ActivatedRoute,
    private readonly studentsService: StudentsService,
  ) {}
}
