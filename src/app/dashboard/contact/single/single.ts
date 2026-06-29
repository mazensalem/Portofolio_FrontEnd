import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ContactService } from '../../../core/services/contact.service';
import { IContact } from '../../../core/models/contact';

@Component({
  selector: 'app-single',
  imports: [],
  templateUrl: './single.html',
  styleUrl: './single.css',
})
export class Single implements OnInit {
  constructor (private router:Router, private _contactService:ContactService, private _cdr:ChangeDetectorRef) {}

  Contact!:IContact;

  ngOnInit(): void {
    const stateObj = this.router.lastSuccessfulNavigation()?.extras.state;
    this._contactService.setSeen(stateObj?.['_id']).subscribe(
      data=>{
        this.Contact = data;
        this._cdr.detectChanges();
      }
    );
  }

}
