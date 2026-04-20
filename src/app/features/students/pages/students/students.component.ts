import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, combineLatest, map } from 'rxjs';
import { StudentsService } from '../../../../core/services/students.service';
import { Student } from '../../models/student';
import Swal from 'sweetalert2';

type SortField = 'id' | 'name' | 'age' | 'gpa';
type SortDirection = 'asc' | 'desc';

@Component({
  selector: 'app-students',
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.css'],
})
export class StudentsComponent {
  readonly pageSize = 5;
  readonly students$ = this.studentsService.students$;

  private readonly searchTermSubject = new BehaviorSubject<string>('');
  private readonly departmentFilterSubject = new BehaviorSubject<string>('all');
  private readonly sortFieldSubject = new BehaviorSubject<SortField>('id');
  private readonly sortDirectionSubject = new BehaviorSubject<SortDirection>(
    'asc',
  );
  private readonly currentPageSubject = new BehaviorSubject<number>(1);

  readonly searchTerm$ = this.searchTermSubject.asObservable();
  readonly departmentFilter$ = this.departmentFilterSubject.asObservable();
  readonly sortField$ = this.sortFieldSubject.asObservable();
  readonly sortDirection$ = this.sortDirectionSubject.asObservable();
  readonly currentPage$ = this.currentPageSubject.asObservable();

  readonly departments$ = this.students$.pipe(
    map((students) =>
      [...new Set(students.map((student) => student.department))].sort((a, b) =>
        a.localeCompare(b),
      ),
    ),
  );

  readonly filteredStudents$ = combineLatest([
    this.students$,
    this.searchTerm$,
    this.departmentFilter$,
  ]).pipe(
    map(([students, searchTerm, department]) => {
      const normalizedSearchTerm = searchTerm.trim().toLowerCase();

      return students.filter((student) => {
        const fullName =
          `${student.firstName} ${student.lastName}`.toLowerCase();
        const matchesSearch =
          fullName.includes(normalizedSearchTerm) ||
          student.email.toLowerCase().includes(normalizedSearchTerm) ||
          student.department.toLowerCase().includes(normalizedSearchTerm);

        const matchesDepartment =
          department === 'all' || student.department === department;

        return matchesSearch && matchesDepartment;
      });
    }),
  );

  readonly sortedStudents$ = combineLatest([
    this.filteredStudents$,
    this.sortField$,
    this.sortDirection$,
  ]).pipe(
    map(([students, sortField, sortDirection]) => {
      const direction = sortDirection === 'asc' ? 1 : -1;

      return [...students].sort((a, b) => {
        if (sortField === 'id') {
          return (a.id - b.id) * direction;
        }

        if (sortField === 'age') {
          return (a.age - b.age) * direction;
        }

        if (sortField === 'gpa') {
          return (a.GPA - b.GPA) * direction;
        }

        const nameA = `${a.firstName} ${a.lastName}`.toLowerCase();
        const nameB = `${b.firstName} ${b.lastName}`.toLowerCase();
        return nameA.localeCompare(nameB) * direction;
      });
    }),
  );

  readonly totalPages$ = this.sortedStudents$.pipe(
    map((students) => Math.max(1, Math.ceil(students.length / this.pageSize))),
  );

  readonly pagedStudents$ = combineLatest([
    this.sortedStudents$,
    this.currentPage$,
    this.totalPages$,
  ]).pipe(
    map(([students, currentPage, totalPages]) => {
      const safePage = Math.min(Math.max(currentPage, 1), totalPages);
      const start = (safePage - 1) * this.pageSize;
      return students.slice(start, start + this.pageSize);
    }),
  );

  readonly pageNumbers$ = this.totalPages$.pipe(
    map((totalPages) => Array.from({ length: totalPages }, (_v, i) => i + 1)),
  );

  constructor(
    private readonly studentsService: StudentsService,
    private readonly router: Router,
  ) {}

  onSearch(term: string): void {
    this.searchTermSubject.next(term);
    this.currentPageSubject.next(1);
  }

  onDepartmentChange(department: string): void {
    this.departmentFilterSubject.next(department);
    this.currentPageSubject.next(1);
  }

  onSortFieldChange(sortField: SortField): void {
    this.sortFieldSubject.next(sortField);
    this.currentPageSubject.next(1);
  }

  onSortDirectionChange(sortDirection: SortDirection): void {
    this.sortDirectionSubject.next(sortDirection);
    this.currentPageSubject.next(1);
  }

  onTableSortChange(sortState: {
    field: SortField;
    direction: SortDirection;
  }): void {
    this.sortFieldSubject.next(sortState.field);
    this.sortDirectionSubject.next(sortState.direction);
    this.currentPageSubject.next(1);
  }

  onPageChange(page: number): void {
    this.currentPageSubject.next(page);
  }

  async onDeleteStudent(student: Student): Promise<void> {
    const result = await Swal.fire({
      title: 'Delete Student?',
      html: `You are about to remove <strong>${student.firstName} ${student.lastName}</strong> from the dashboard.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Yes, delete',
      cancelButtonText: 'Cancel',
      reverseButtons: true,
      customClass: {
        popup: 'swal-dashboard',
      },
    });

    if (!result.isConfirmed) {
      return;
    }

    this.studentsService.deleteStudent(student.id);

    await Swal.fire({
      title: 'Deleted',
      text: `${student.firstName} ${student.lastName} has been removed successfully.`,
      icon: 'success',
      timer: 1600,
      showConfirmButton: false,
      customClass: {
        popup: 'swal-dashboard',
      },
    });
  }

  onViewStudent(studentId: number): void {
    this.router.navigate(['/student', studentId]);
  }

  trackByStudentId(_index: number, student: Student): number {
    return student.id;
  }
}
