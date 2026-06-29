import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IEducation } from '../models/education';

@Injectable({
  providedIn: 'root',
})
export class EducationService {
  constructor (private _http:HttpClient){}
  private url = 'http://localhost:3000/education';

  getAllEducation(){
    return this._http.get<IEducation[]>(this.url);
  }
}
