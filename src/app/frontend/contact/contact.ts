import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactService } from '../../core/services/contact.service';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})

export class Contact implements OnInit {
  contactForm!:FormGroup;
  constructor (private _contactService:ContactService, private _cdr:ChangeDetectorRef) {}
  massage = '';

  ngOnInit(): void {
    this.contactForm = new FormGroup({
      name: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      msg: new FormControl('', Validators.required),
    })
  }

  Send(){
    this._contactService.Send(this.contactForm.value).subscribe(data => {
      if (data.Date){
        this.massage = `Massage sucesfully send on ${ (new Date(data.Date)).toLocaleDateString('en-DE') }`;
      }

      this.contactForm.reset();
      this._cdr.detectChanges();
    })
  }

}
