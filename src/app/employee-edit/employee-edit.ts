import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RestApiService } from '../shared/rest-api.service';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-employee-edit',
  imports: [FormsModule],
  templateUrl: './employee-edit.html',
  styleUrl: './employee-edit.css',
})
export class EmployeeEdit {
   id!: number;
  employeeData: any  = {};
 
  constructor(public restApi:RestApiService,
    public actRoute : ActivatedRoute,
    public route : Router
  ){}
 
  ngOnInit(): void {
      this.id = this.actRoute.snapshot.params['id'];
      this.restApi.getEmployee(this.id).subscribe((data:{}) => {
        this.employeeData = data;
      })
  }
  updateEmployee(){
    if(window.confirm('Are you sure, you want to update')){
      this.restApi.updateEmployee(this.id,this.employeeData).subscribe(data =>{
        this.route.navigate(['/employee-list'])
      })
    }
  }
}
