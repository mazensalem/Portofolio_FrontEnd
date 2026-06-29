import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IExperience } from '../../core/models/experience';
import { ExperienceService } from '../../core/services/experience.service';

@Component({
  selector: 'app-experience',
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience implements OnInit {
  experiences!: IExperience[];

  constructor (private _experienceService:ExperienceService, private _cdr:ChangeDetectorRef) {}

  ngOnInit(): void {
    this._experienceService.getAllExperience().subscribe(
      data => {
        this.experiences = data;
        this.experiences = this.experiences.map((el)=>{
          return {
            ...el, 
            startDate: (new Date(el.startDate)).toLocaleDateString('en-DE'),
            endDate: el.endDate ? (new Date(el.endDate)).toLocaleDateString('en-DE') : "present"
          }
        });
        
        this._cdr.detectChanges();
      }
    )
  }
  
}
