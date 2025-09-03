import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { employeeModel } from './model/Employee';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  employeeForm: FormGroup = new FormGroup({});
  employeeObj: employeeModel = new employeeModel;
  empoyeeList: employeeModel[] = [];
  constructor() {
    this.createForm();
    debugger;
    const oldData = localStorage.getItem("EmpData");
    if (oldData != null){
      const parseData = JSON.parse(oldData);
      this.empoyeeList = parseData;
    } 
  }

  createForm() {
    this.employeeForm = new FormGroup({
      empId: new FormControl(this.employeeObj.empId),
      name: new FormControl(this.employeeObj.name,Validators.required),
      city: new FormControl(this.employeeObj.city),
      state: new FormControl(this.employeeObj.state),
      emailId: new FormControl(this.employeeObj.emailId,Validators.required),
      contactNo: new FormControl(this.employeeObj.contactNo,Validators.required),
      address: new FormControl(this.employeeObj.address),
      pincode: new FormControl(this.employeeObj.pincode),
    })
  }

  reset(){
    this.employeeObj = new employeeModel();
    this.createForm();
  }

  onSave() {
    debugger; 
    const oldData = localStorage.getItem("EmpData");
    if (oldData != null) {
      const parseData = JSON.parse(oldData);
      this.employeeForm.controls['empId'].setValue(parseData.length + 1);
      this.empoyeeList.unshift(this.employeeForm.value)
    }else{
      this.empoyeeList.unshift(this.employeeForm.value);
    }
    localStorage.setItem("EmpData",JSON.stringify(this.empoyeeList))
    this.reset();
  }

  onEdit(item:employeeModel){
    this.employeeObj = item;
    this.createForm();
  }

  onUpdate(){
    const record = this.empoyeeList.find(m=>m.empId == this.employeeForm.controls['empId'].value);
    if(record != undefined){
      record.address = this.employeeForm.controls['address'].value;
      record.name = this.employeeForm.controls['name'].value;
      record.contactNo = this.employeeForm.controls['contactNo'].value;
      record.pincode = this.employeeForm.controls['pincode'].value;
      record.state = this.employeeForm.controls['state'].value;
      record.city = this.employeeForm.controls['city'].value;
    }
    localStorage.setItem("EmpData",JSON.stringify(this.empoyeeList));
    this.reset();
  }

  onDelete(id:number){
    const isDelete = confirm("Are you sure want to Delete");
    if(isDelete){
      const index = this.empoyeeList.findIndex(m=>m.empId == id);
      this.empoyeeList.splice(index,1);
      localStorage.setItem("EmpData",JSON.stringify(this.empoyeeList));
    }
  }
}
