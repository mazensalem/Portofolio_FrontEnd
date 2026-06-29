import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IContact } from '../../core/models/contact';
import { ContactService } from '../../core/services/contact.service';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-contact',
  imports: [RouterLink],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnInit{
  contacts!:IContact[];
  filterSeen = true;
  msg = '';

  constructor (private _contactServices:ContactService, private _cdr:ChangeDetectorRef){}
  
  refresh(){
    if (this.filterSeen){
      this._contactServices.getUnreadContacts().subscribe(
        data => {
          this.contacts = data;
          this._cdr.detectChanges();
        }
      )
    }else{
      this._contactServices.getAllContacts().subscribe(
        data => {
          this.contacts = data;
          this._cdr.detectChanges();
        }
      )
    }
  }

  filter(){
    this.filterSeen = !this.filterSeen;
    this.refresh();
  }

  delete(id: string){
    this._contactServices.deleteContact(id).subscribe(
      data => {
        this.refresh();
        this.msg = `Contact with email ${data.email} Deleted`;
      }
    )
  }

  ngOnInit(): void {
    this.refresh();
  }
}
