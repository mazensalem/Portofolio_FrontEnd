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

  deleteSkill(id:string){
    return this._http.delete<ISkills>(this.url + `delete/${id}`);
  }

  createSkill(skill:ISkills){
    return this._http.post<ISkills>(this.url + `add/`, skill);
  }

  editSkill(id:string, skill:ISkills){
    return this._http.put<ISkills>(this.url + `edit/${id}`, skill);
  }

}
