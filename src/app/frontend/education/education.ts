import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IEducation } from '../../core/models/education';
import { EducationService } from '../../core/services/education.service';

@Component({
  selector: 'app-education',
  imports: [],
  templateUrl: './education.html',
  styleUrl: './education.css',
})
export class Education implements OnInit{
  educations!:IEducation[];
  
  constructor (private _educationService:EducationService, private _cdr:ChangeDetectorRef) {}

  ngOnInit(): void {
    this._educationService.getAllEducation().subscribe(
      data => {
        this.educations = data.map(el => {return {...el, startDate: (new Date(el.startDate)).toLocaleDateString('en-DE'), endDate: el.endDate ? (new Date(el.endDate)).toLocaleDateString('en-DE') : 'present'}});
        this._cdr.detectChanges();
      }
    )

  }
}
