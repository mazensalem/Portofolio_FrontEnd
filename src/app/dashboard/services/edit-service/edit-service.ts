import { Component, OnInit } from '@angular/core';
import { Form, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IService } from '../../../core/models/service';
import { ServicesService } from '../../../core/services/services.service';

@Component({
  selector: 'app-edit-service',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-service.html',
  styleUrl: './edit-service.css',
})
export class EditService implements OnInit {
  msg = '';
  serviceUpadateForm!:FormGroup;
  service!:IService;

  constructor (private _router:Router, private _serviceService:ServicesService){}
  
  ngOnInit(): void {
    const state =this._router.lastSuccessfulNavigation()?.extras.state;
    this.service = state as IService;

    this.serviceUpadateForm = new FormGroup({
      title: new FormControl(this.service.title),
      desc: new FormControl(this.service.desc),
      img: new FormControl()
    });    
  }


  setImg(event: any){
    if (event.target.files.length > 0){
      this.serviceUpadateForm.patchValue({'img': event.target.files[0]});
    }
  }

  Send(){
    const ServiceData = new FormData();
    ServiceData.append('title', this.serviceUpadateForm.value.title);
    ServiceData.append('desc', this.serviceUpadateForm.value.desc);
    ServiceData.append('img', this.serviceUpadateForm.value.img);

    this._serviceService.updateService(this.service._id, ServiceData).subscribe(
      data => {
        this._router.navigate(['/admin/services'])
      }
    )
  }
}
