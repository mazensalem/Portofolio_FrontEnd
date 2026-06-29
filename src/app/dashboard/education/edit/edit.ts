import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IEducation } from '../../../core/models/education';
import { EducationService } from '../../../core/services/education.service';

@Component({
  selector: 'app-edit',
  imports: [ReactiveFormsModule],
  templateUrl: './edit.html',
  styleUrl: './edit.css',
})
export class Edit implements OnInit {
  msg = '';
  editEduForm!:FormGroup;
  Edu!:IEducation;

  constructor (private _educationService:EducationService, private _router:Router, private _cdr:ChangeDetectorRef){}

  updateEdu(){
    this._educationService.updateService(this.Edu._id, this.editEduForm.value).subscribe(
      data => {
        this._router.navigate(['/admin/education'])
      }
    )


  }
  
  ngOnInit(): void {
    const state = this._router.lastSuccessfulNavigation()?.extras.state;
    this.Edu = state as IEducation;

    this.editEduForm = new FormGroup({
      degree: new FormControl(this.Edu.degree, Validators.required),
      institute: new FormControl(this.Edu.institute, Validators.required),
      startDate: new FormControl((new Date(this.Edu.startDate)).toLocaleDateString().split("/").reverse().join("-"), Validators.required),
      endDate: new FormControl((new Date(this.Edu.endDate)).toLocaleDateString().split("/").reverse().join("-"), Validators.required),
      gpa: new FormControl(this.Edu.gpa, [Validators.required, Validators.min(0), Validators.max(4)])
    })
  }

}
