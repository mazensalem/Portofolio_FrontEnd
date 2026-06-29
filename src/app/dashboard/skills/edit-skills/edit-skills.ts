import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ISkills } from '../../../core/models/skills';
import { SkillsService } from '../../../core/services/skills.service';

@Component({
  selector: 'app-edit-skills',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-skills.html',
  styleUrl: './edit-skills.css',
})
export class EditSkills implements OnInit {
  skillEditForm!:FormGroup;
  Skill!:ISkills;
  constructor (private _router:Router, private _skillService:SkillsService){}
  
  ngOnInit(): void {
    const state = this._router.lastSuccessfulNavigation()?.extras.state;
    this.Skill = state as ISkills;

    this.skillEditForm = new FormGroup({
      title: new FormControl(this.Skill.title, Validators.required),
      rating: new FormControl(this.Skill.rating, Validators.required)
    })
  }

  Send(){
    this._skillService.editSkill(this.Skill._id, this.skillEditForm.value).subscribe(
      data => {
        this._router.navigate(['/admin/skills']);
      }
    );
  }
}
