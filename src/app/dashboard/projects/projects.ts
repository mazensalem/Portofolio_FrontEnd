import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IProject } from '../../core/models/projects';
import { ProjectsService } from '../../core/services/projects.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-projects',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit {
  constructor (private _projectServices:ProjectsService, private _cdr:ChangeDetectorRef) {}
  projectsList!:IProject[];
  projectCreationForm:FormGroup = new FormGroup({
    title: new FormControl('', [Validators.required]),
    GitHub: new FormControl('', [Validators.required]),
    desc: new FormControl('', [Validators.required]),
    Date: new FormControl('', [Validators.required])
  });
  msg = '';

  refresh(){
    this._projectServices.getall().subscribe(
      data => {
        this.projectsList = data;
        this._cdr.detectChanges();
      }
    );
  }

  ngOnInit(): void {
    this.refresh();
  }

  Send(){
    this._projectServices.createProject(this.projectCreationForm.value).subscribe(
      data => {
        this.projectCreationForm.reset();
        this.refresh();
      }
    )
  }

  deleteProject(id:string){
    this._projectServices.deleteProject(id).subscribe(
      data => {
        this.msg = 'Deleted Project';
        this.refresh();
      }
    );
  }
}
