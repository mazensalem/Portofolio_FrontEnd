import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IExperience } from '../models/experience';

@Injectable({
  providedIn: 'root',
})
export class ExperienceService {
  constructor (private _http:HttpClient) {}
  private url = 'http://localhost:3000/experience'

  getAllExperience(){
    return this._http.get<IExperience []>(this.url);
  }

  createExperience(exp:IExperience){
    return this._http.post<IExperience>(this.url + '/add', exp);
  }

  deleteExperience(id:string){
    return this._http.delete<IExperience>(this.url + `/delete/${id}`);
  }

  updateExperience(id:string, exp:IExperience){
    return this._http.put<IExperience>(this.url + `/edit/${id}`, exp);
  }
}
