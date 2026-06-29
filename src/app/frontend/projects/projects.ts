import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IProject } from '../../core/models/projects';
import { ProjectsService } from '../../core/services/projects.service';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit {
  projects!: IProject[];
  
  constructor(private _projectsServices:ProjectsService, private _cdr:ChangeDetectorRef){}

  ngOnInit(): void {
    this._projectsServices.getall().subscribe(
      data => {
        this.projects = data.map((el) => {return {...el, Date: (new Date(el.Date)).toLocaleDateString('en-DE')}});
        
        this._cdr.detectChanges();
      }
    )
  }
  
}
