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

}
