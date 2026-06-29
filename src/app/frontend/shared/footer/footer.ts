import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IAbout } from '../../../core/models/about';
import { HttpClient } from '@angular/common/http';
import { AboutServices } from '../../../core/services/about.service';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer implements OnInit {
  about:IAbout = {
    summary: '',
    address: '',
    email: '',
    phone: '',
    title: '',
    socials: []
  };

  constructor (private _aboutService:AboutServices, private _cdr:ChangeDetectorRef) {}
  ngOnInit(): void {

    this._aboutService.getCurrentAbout().subscribe(
      data => {
        this.about = data;
        this._cdr.detectChanges();
      }
    )

  }
}
