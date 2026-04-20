import { Injectable } from '@angular/core';
import { Student } from '../../features/students/models/student';
import { BehaviorSubject, Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StudentsService {
  private readonly studentsSubject = new BehaviorSubject<Student[]>([
    {
      id: 1,
      firstName: 'Youssef',
      lastName: 'Mahmoud',
      age: 21,
      gender: 'male',
      email: 'youssef.mahmoud@campus.edu',
      phone: '+20 101 234 5678',
      address: '15 Tahrir Street',
      city: 'Cairo',
      country: 'Egypt',
      department: 'Computer Science',
      level: 4,
      GPA: 3.67,
      enrollmentDate: '2022-10-01',
      isActive: true,
    },
    {
      id: 2,
      firstName: 'Salma',
      lastName: 'Adel',
      age: 20,
      gender: 'female',
      email: 'salma.adel@campus.edu',
      phone: '+20 112 765 9831',
      address: '42 Nile Corniche',
      city: 'Giza',
      country: 'Egypt',
      department: 'Information Systems',
      level: 3,
      GPA: 3.81,
      enrollmentDate: '2023-09-15',
      isActive: true,
    },
    {
      id: 3,
      firstName: 'Omar',
      lastName: 'Hassan',
      age: 22,
      gender: 'male',
      email: 'omar.hassan@campus.edu',
      phone: '+20 100 445 7788',
      address: '8 University Road',
      city: 'Alexandria',
      country: 'Egypt',
      department: 'Software Engineering',
      level: 4,
      GPA: 3.42,
      enrollmentDate: '2021-09-20',
      isActive: false,
    },
    {
      id: 4,
      firstName: 'Mariam',
      lastName: 'Tarek',
      age: 19,
      gender: 'female',
      email: 'mariam.tarek@campus.edu',
      phone: '+20 122 336 9911',
      address: '28 Garden City',
      city: 'Cairo',
      country: 'Egypt',
      department: 'Artificial Intelligence',
      level: 2,
      GPA: 3.92,
      enrollmentDate: '2024-02-01',
      isActive: true,
    },
    {
      id: 5,
      firstName: 'Ahmed',
      lastName: 'Fathy',
      age: 23,
      gender: 'male',
      email: 'ahmed.fathy@campus.edu',
      phone: '+20 109 887 6655',
      address: '10 Smouha Street',
      city: 'Alexandria',
      country: 'Egypt',
      department: 'Computer Science',
      level: 4,
      GPA: 3.55,
      enrollmentDate: '2021-10-10',
      isActive: true,
    },
    {
      id: 6,
      firstName: 'Nour',
      lastName: 'Khaled',
      age: 20,
      gender: 'female',
      email: 'nour.khaled@campus.edu',
      phone: '+20 115 443 2211',
      address: '55 Nasr City',
      city: 'Cairo',
      country: 'Egypt',
      department: 'Data Science',
      level: 3,
      GPA: 3.88,
      enrollmentDate: '2023-09-05',
      isActive: true,
    },
    {
      id: 7,
      firstName: 'Karim',
      lastName: 'Samy',
      age: 22,
      gender: 'male',
      email: 'karim.samy@campus.edu',
      phone: '+20 100 998 7766',
      address: '3 Sporting Avenue',
      city: 'Alexandria',
      country: 'Egypt',
      department: 'Software Engineering',
      level: 4,
      GPA: 3.25,
      enrollmentDate: '2021-09-18',
      isActive: false,
    },
    {
      id: 8,
      firstName: 'Farah',
      lastName: 'Mostafa',
      age: 19,
      gender: 'female',
      email: 'farah.mostafa@campus.edu',
      phone: '+20 121 555 8899',
      address: '77 Maadi Street',
      city: 'Cairo',
      country: 'Egypt',
      department: 'Information Systems',
      level: 2,
      GPA: 3.73,
      enrollmentDate: '2024-01-20',
      isActive: true,
    },
    {
      id: 9,
      firstName: 'Hassan',
      lastName: 'Yehia',
      age: 21,
      gender: 'male',
      email: 'hassan.yehia@campus.edu',
      phone: '+20 102 667 3344',
      address: '12 Sidi Gaber',
      city: 'Alexandria',
      country: 'Egypt',
      department: 'Cyber Security',
      level: 3,
      GPA: 3.6,
      enrollmentDate: '2022-09-25',
      isActive: true,
    },
    {
      id: 10,
      firstName: 'Laila',
      lastName: 'Nabil',
      age: 22,
      gender: 'female',
      email: 'laila.nabil@campus.edu',
      phone: '+20 110 223 4455',
      address: '5 Zamalek Street',
      city: 'Cairo',
      country: 'Egypt',
      department: 'Artificial Intelligence',
      level: 4,
      GPA: 3.95,
      enrollmentDate: '2021-09-30',
      isActive: true,
    },
    {
      id: 11,
      firstName: 'Mostafa',
      lastName: 'Gamal',
      age: 23,
      gender: 'male',
      email: 'mostafa.gamal@campus.edu',
      phone: '+20 101 778 9900',
      address: '20 Cleopatra Street',
      city: 'Alexandria',
      country: 'Egypt',
      department: 'Computer Engineering',
      level: 4,
      GPA: 3.4,
      enrollmentDate: '2020-09-15',
      isActive: false,
    },
    {
      id: 12,
      firstName: 'Dina',
      lastName: 'Hossam',
      age: 20,
      gender: 'female',
      email: 'dina.hossam@campus.edu',
      phone: '+20 114 889 1122',
      address: '90 Dokki Street',
      city: 'Giza',
      country: 'Egypt',
      department: 'Business Informatics',
      level: 3,
      GPA: 3.78,
      enrollmentDate: '2023-09-10',
      isActive: true,
    },
  ]);

  readonly students$: Observable<Student[]> =
    this.studentsSubject.asObservable();

  getStudents(): Student[] {
    return this.studentsSubject.getValue();
  }

  addStudent(student: Omit<Student, 'id'>): void {
    const currentStudents = this.studentsSubject.value;
    const nextId =
      currentStudents.length > 0
        ? Math.max(
            ...currentStudents.map((existingStudent) => existingStudent.id),
          ) + 1
        : 1;

    this.studentsSubject.next([...currentStudents, { id: nextId, ...student }]);
  }

  deleteStudent(id: number): void {
    const currentStudents = this.studentsSubject.value;
    const updatedStudents = currentStudents.filter(
      (student) => student.id !== id,
    );
    this.studentsSubject.next(updatedStudents);
  }

  getStudentById(id: number): Observable<Student | undefined> {
    return this.students$.pipe(
      map((students) => students.find((student) => student.id === id)),
    );
  }
}
