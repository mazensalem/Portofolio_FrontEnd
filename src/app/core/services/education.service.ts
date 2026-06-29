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

  deleteEducation(id:string){
    return this._http.delete<IEducation>(this.url + `/delete/${id}`);
  }

  addEducation(Edu:IEducation){
    return this._http.post<IEducation>(this.url + '/add', Edu);
  }

  updateService(id:string, edu:IEducation){
    return this._http.put<IEducation>(this.url + `/edit/${id}`, edu)
  }

}
