import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { StudentService } from '../services/student.service';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent{
  constructor(private studentservice:StudentService){}
  registerform=new FormGroup({
    firstName:new FormControl(''),
    lastname:new FormControl(''),
    email:new FormControl(''),
    mobile:new FormControl(''),
    address:new FormControl(''),

  })
  onsubmit(){
    console.log(this.registerform.value);
    this.studentservice.postStudents(this.registerform.value).subscribe({
      next:(data)=>{
        console.log("form submitted successfully",data);
        this.registerform.reset();
        },
        error:(err)=>console.error('Error while submitting form:',err)
  });
}
  // ngOnInit(): void {
  //   this.studentservice.postStudents(this).subscribe({
  //     next: (data) => {
  //       console.log('Form submitted successfully:', data);
  //     },
  //     error: (err) => console.error('Error while submitting form:', err)
  //   });
  // }


}
