import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ExperienceService } from '../../core/services/experience.service';
import { IExperience } from '../../core/models/experience';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-experience',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience implements OnInit {
  ExperienceList!:IExperience[];
  msg = '';
  CreateExpForm:FormGroup = new FormGroup({
    position: new FormControl('', Validators.required),
    company: new FormControl('', Validators.required),
    startDate: new FormControl('', Validators.required),
    endDate: new FormControl('', Validators.required),
    desc: new FormControl('', Validators.required)
  });

  constructor(private _experiendService:ExperienceService, private _cdr:ChangeDetectorRef){}
  
  refresh(){
    this._experiendService.getAllExperience().subscribe(
      data => {
        this.ExperienceList = data;
        this._cdr.detectChanges();
      }
    )
  }

  ngOnInit(): void {
    this.refresh();
  }

  deleteExp(id:string){
    this._experiendService.deleteExperience(id).subscribe(
      data => {
        this.msg = 'Deleted Successfully'
        this.refresh();
      }
    );
  }

  Send(){
    this._experiendService.createExperience(this.CreateExpForm.value).subscribe(
      data => {
        this.msg = 'Successfuly Created';
        this.CreateExpForm.reset();
        this.refresh();
      }
    )
  }
}
