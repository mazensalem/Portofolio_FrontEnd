import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ServicesService } from '../../core/services/services.service';
import { IService } from '../../core/models/service';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services implements OnInit {
  servicesList!:IService[];
  backendServer = 'http://localhost:3000/files/';
  constructor (private _servicesService:ServicesService, private _cdr:ChangeDetectorRef){}
  ngOnInit(): void {
    this._servicesService.getAllServices().subscribe(
      data => {
        this.servicesList = data;
        this._cdr.detectChanges();
      }
    )
  }
}
