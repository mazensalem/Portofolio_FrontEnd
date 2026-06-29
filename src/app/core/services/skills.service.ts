import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ISkills } from '../models/skills';

@Injectable({
  providedIn: 'root',
})
export class SkillsService {
  constructor (private _http:HttpClient){}
  private url = 'http://localhost:3000/skills/';
  getAllSkills(){
    return this._http.get<ISkills []>(this.url);
  }
}
