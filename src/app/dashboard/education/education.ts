import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { EducationService } from '../../core/services/education.service';
import { IEducation } from '../../core/models/education';
import { FormControl, FormGroup, ReactiveFormsModule, Validators, ɵInternalFormsSharedModule } from "@angular/forms";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-education',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule, RouterLink],
  templateUrl: './education.html',
  styleUrl: './education.css',
})
export class Education implements OnInit {
  constructor (private _educationService:EducationService, private _cdr:ChangeDetectorRef) {}
  msg = '';
  EducationList!:IEducation[];
  createEduForm!:FormGroup;


  refresh(){
    this._educationService.getAllEducation().subscribe(
      data => {
        this.EducationList = data;
        this._cdr.detectChanges();
      }
    )
  }

  ngOnInit(): void {
    this.refresh();

    this.createEduForm = new FormGroup({
      degree: new FormControl('', Validators.required),
      institute: new FormControl('', Validators.required),
      startDate: new FormControl('', Validators.required),
      endDate: new FormControl(''),
      gpa: new FormControl(0, [Validators.required, Validators.min(0), Validators.max(4)])
    })
  }

  createEdu(){
    this._educationService.addEducation(this.createEduForm.value).subscribe(
      data => {
        this.createEduForm.reset();
        this.msg = `Created education with ${data.institute}`;
        this.refresh();
      }
    );
  }

  deleteEdu(id:string){
    this._educationService.deleteEducation(id).subscribe(
      data => {
        this.msg = "education deleted";
        this.refresh();
      }
    )
  }

}
