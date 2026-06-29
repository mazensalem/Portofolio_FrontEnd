import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ISkills } from '../../core/models/skills';
import { SkillsService } from '../../core/services/skills.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-skills',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills implements OnInit {
  constructor (private _skillsServices:SkillsService, private _cdr:ChangeDetectorRef){}
  msg = '';
  skills!:ISkills[];
  skillCreateForm:FormGroup = new FormGroup(
    {
      title: new FormControl('', Validators.required),
      rating: new FormControl(0, Validators.required)
    }
  );

  refresh(){
    this._skillsServices.getAllSkills().subscribe(
      data => {
        this.skills = data;
        this._cdr.detectChanges();
      }
    )
  }
  
  ngOnInit(): void {
    this.refresh();
  }


  deleteSkill(id:string){
    this._skillsServices.deleteSkill(id).subscribe(
      data => {
        this.msg = 'Deleted Successfully';
        this.refresh();
      }
    )
  }

  Send(){
    this._skillsServices.createSkill(this.skillCreateForm.value).subscribe(
      data => {
        this.msg = 'Created Successfully';
        this.refresh();
      }
    )
  }
}
