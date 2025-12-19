import { Component, OnInit } from '@angular/core';
import { StudentService, Student } from './services/student.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
   styleUrls: ['./app.component.css']

})
export class AppComponent implements OnInit {
  students: any=[];

  constructor(private studentservice:StudentService ) {}

  ngOnInit(): void {
    this.studentservice.getStudents().subscribe({
      next: (data) => {this.students = data; console.log('Students loaded:', this.students);},
      error: (err) => console.error('Error while loading students:', err)
    });
  }
}