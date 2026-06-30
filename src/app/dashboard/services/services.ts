import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ServicesService } from '../../core/services/services.service';
import { IService } from '../../core/models/service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-services',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services implements OnInit {
  constructor (private _serviceServices:ServicesService, private _cdr:ChangeDetectorRef){}
  ServicesList!:IService[];
  msg = '';
  serviceCreateForm:FormGroup = new FormGroup(
    {
      title: new FormControl('', Validators.required),
      desc: new FormControl('', Validators.required),
      img: new FormControl()
    }
  )

  refresh(){
    this._serviceServices.getAllServices().subscribe(
      data => {
        this.ServicesList = data;
        this._cdr.detectChanges();
      }
    )
  }
  
  ngOnInit(): void {
    this.refresh();
  }
  
  Send(){
    const formData = new FormData();
    formData.append('title', this.serviceCreateForm.value.title);
    formData.append('desc', this.serviceCreateForm.value.desc);
    formData.append('img', this.serviceCreateForm.value.img);
    

    this._serviceServices.createService(formData).subscribe(
      data => {
        this.serviceCreateForm.reset();
        this.refresh();
      }
    )
  }

  deleteService(id:string){
    this._serviceServices.deleteService(id).subscribe(
      data => {
        this.msg = 'Deleted Success'
        this.refresh();
      }
    )
  }

  setImg(event:any){
    if (event.target.files.length > 0){
      
      this.serviceCreateForm.patchValue({img: event.target.files[0]});
    }
  }

}
