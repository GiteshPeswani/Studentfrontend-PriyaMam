import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FormComponent } from '../form/form.component';

export interface Student {
  id: number;
  name: string;
  branch: string;
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private baseUrl = 'http://localhost:8080/students';

  constructor(private http: HttpClient) { }

  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.baseUrl);
  }
  postStudents(student:any):Observable<any>{
    return this.http.post(`${this.baseUrl}`,student);
}
getStudentById(id:number):Observable<Student>{
return this.http.get<Student>(`${this.baseUrl}/${id}`);
}
}