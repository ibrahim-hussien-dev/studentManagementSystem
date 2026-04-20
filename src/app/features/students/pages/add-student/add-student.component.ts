import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentsService } from '../../../../core/services/students.service';
import { Gender } from '../../models/student';

@Component({
  selector: 'app-add-student',
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.css'],
})
export class AddStudentComponent {
  readonly departments = [
    'Computer Science',
    'Software Engineering',
    'Information Systems',
    'Artificial Intelligence',
    'Cyber Security',
  ];

  readonly levels = [1, 2, 3, 4];

  readonly studentForm = this.formBuilder.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    age: [18, [Validators.required, Validators.min(16), Validators.max(60)]],
    gender: ['male' as Gender, [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[+\d\s-]{8,20}$/)]],
    address: ['', [Validators.required, Validators.minLength(5)]],
    city: ['', [Validators.required]],
    country: ['', [Validators.required]],
    department: ['Computer Science', [Validators.required]],
    level: [1, [Validators.required, Validators.min(1), Validators.max(4)]],
    GPA: [2.5, [Validators.required, Validators.min(0), Validators.max(4)]],
    enrollmentDate: ['', [Validators.required]],
    isActive: [true],
  });

  submitted = false;

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly studentsService: StudentsService,
    private readonly router: Router,
  ) {}

  get f() {
    return this.studentForm.controls;
  }

  isInvalid(controlName: keyof typeof this.studentForm.controls): boolean {
    const control = this.studentForm.get(controlName);
    return !!control && control.invalid && (control.touched || this.submitted);
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    const formValue = this.studentForm.getRawValue();

    this.studentsService.addStudent({
      firstName: formValue.firstName ?? '',
      lastName: formValue.lastName ?? '',
      age: Number(formValue.age ?? 18),
      gender: (formValue.gender ?? 'male') as Gender,
      email: formValue.email ?? '',
      phone: formValue.phone ?? '',
      address: formValue.address ?? '',
      city: formValue.city ?? '',
      country: formValue.country ?? '',
      department: formValue.department ?? 'Computer Science',
      level: Number(formValue.level ?? 1),
      GPA: Number(formValue.GPA ?? 0),
      enrollmentDate: formValue.enrollmentDate ?? '',
      isActive: !!formValue.isActive,
    });

    this.router.navigate(['/students']);
  }
}
