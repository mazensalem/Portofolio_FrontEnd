import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProjectsService } from '../../../core/services/projects.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IProject } from '../../../core/models/projects';

@Component({
  selector: 'app-edit-project',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-project.html',
  styleUrl: './edit-project.css',
})
export class EditProject implements OnInit {
  msg = '';
  projectEditForm!:FormGroup;
  project!:IProject;

  constructor (private _router:Router, private _projectServices:ProjectsService) {}
  
  ngOnInit(): void {
    const state = this._router.lastSuccessfulNavigation()?.extras.state;
    this.project = state as IProject;

    this.projectEditForm = new FormGroup({
      title: new FormControl(this.project.title, [Validators.required]),
      GitHub: new FormControl(this.project.GitHub, [Validators.required]),
      desc: new FormControl(this.project.desc, [Validators.required]),
      Date: new FormControl((new Date(this.project.Date)).toISOString().slice(0, 10), [Validators.required])
    })
  }

  Send(){
    this._projectServices.updateProject(this.project._id, this.projectEditForm.value).subscribe(
      data => {
        this._router.navigate(['/admin/projects']);
      }
    )
  }
}
