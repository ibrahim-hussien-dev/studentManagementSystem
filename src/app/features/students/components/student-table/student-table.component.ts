import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../../models/student';

type SortField = 'id' | 'name' | 'age' | 'gpa';
type SortDirection = 'asc' | 'desc';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.css'],
})
export class StudentTableComponent {
  @Input() students: Student[] = [];
  @Input() sortField: SortField = 'id';
  @Input() sortDirection: SortDirection = 'asc';

  @Output() viewStudent = new EventEmitter<number>();
  @Output() deleteStudent = new EventEmitter<Student>();
  @Output() sortChange = new EventEmitter<{
    field: SortField;
    direction: SortDirection;
  }>();

  onViewStudent(studentId: number): void {
    this.viewStudent.emit(studentId);
  }

  onDeleteStudent(student: Student): void {
    this.deleteStudent.emit(student);
  }

  onSortColumn(field: SortField): void {
    let newDirection: SortDirection = 'asc';
    if (this.sortField === field && this.sortDirection === 'asc') {
      newDirection = 'desc';
    }
    this.sortChange.emit({ field, direction: newDirection });
  }

  getSortIcon(field: SortField): string {
    if (this.sortField !== field) return '';
    return this.sortDirection === 'asc' ? '↑' : '↓';
  }
}
