import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IProject } from '../models/projects';

@Injectable({
  providedIn: 'root',
})
export class ProjectsService {
  constructor (private _http:HttpClient){}
  private url = 'http://localhost:3000/projects'

  getall(){
    return this._http.get<IProject[]>(this.url)
  }

}
