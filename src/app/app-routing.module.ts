import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { GetbyidComponent } from './getbyid/getbyid.component';
import { FormComponent } from './form/form.component';

const routes: Routes = [
  {
    path:'getbyid',
    component:GetbyidComponent
  },
  {
    path:'',
    component:FormComponent
  }
  

  



  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
