import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IExperience } from '../../../core/models/experience';
import { ExperienceService } from '../../../core/services/experience.service';

@Component({
  selector: 'app-edit-experience',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-experience.html',
  styleUrl: './edit-experience.css',
})
export class EditExperience implements OnInit {
  constructor (private _router:Router, private _experienceService:ExperienceService){}

  editExpForm!:FormGroup;
  exp!:IExperience;

  ngOnInit(): void {
    const state = this._router.lastSuccessfulNavigation()?.extras.state;
    this.exp = state as IExperience;
    
    this.editExpForm = new FormGroup({
      position: new FormControl(this.exp.position, Validators.required),
      company: new FormControl(this.exp.company, Validators.required),
      startDate: new FormControl((new Date(this.exp.startDate)).toISOString().slice(0, 10), Validators.required),
      endDate: new FormControl((new Date(this.exp.endDate)).toISOString().slice(0, 10), Validators.required),
      desc: new FormControl(this.exp.desc, Validators.required)
    });
  }

  Send(){
    this._experienceService.updateExperience(this.exp._id, this.editExpForm.value).subscribe(
      data => {
        this._router.navigate(['admin/experience']);
      }
    )
  }

}
