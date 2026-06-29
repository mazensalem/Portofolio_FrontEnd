import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SkillsService } from '../../core/services/skills.service';
import { ISkills } from '../../core/models/skills';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills implements OnInit {
  skills!:ISkills[];
  constructor (private _skillsService:SkillsService, private _cdr:ChangeDetectorRef) {}
  ngOnInit(): void {
    this._skillsService.getAllSkills().subscribe(
      data => {
        this.skills = data;
        this._cdr.detectChanges();
      }
    )

  }
}
