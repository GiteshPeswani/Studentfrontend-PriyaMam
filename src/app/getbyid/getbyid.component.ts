import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { StudentService } from '../services/student.service';

@Component({
  selector: 'app-getbyid',
  templateUrl: './getbyid.component.html',
  styleUrls: ['./getbyid.component.css']
})
export class GetbyidComponent {
  constructor(private studentservice:StudentService){}
  student:any=null;
  loginform=new FormGroup({
    ID:new FormControl('')
  });

  getbyid(){
    const id=Number(this.loginform.get('ID')?.value);
    this.student=null;
    this.studentservice.getStudentById(id).subscribe({
      next:(data)=>{
        this.student=data;
        console.log("Student Data Fetched:",data);
        
      },
      error:(err)=>console.error('Error while fetching student by ID:',err)
    });
  }
}
