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

  createProject(project:IProject){
    return this._http.post(this.url + '/add', project);
  }

  deleteProject(id:string){
    return this._http.delete(this.url + `/delete/${id}`);
  }

  updateProject(id:string, project:IProject){
    return this._http.put(this.url + `/edit/${id}`, project);
  }

}
