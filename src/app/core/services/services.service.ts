import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IService } from '../models/service';

@Injectable({
  providedIn: 'root',
})
export class ServicesService {
  constructor (private _http:HttpClient){}
  private url = 'http://localhost:3000/services';

  getAllServices(){
    return this._http.get<IService[]>(this.url);
  }

  deleteService(id:string){
    return this._http.delete<IService>(this.url + `/delete/${id}`);
  }

  createService(service:FormData){
    return this._http.post<IService>(this.url + `/add`, service);
  }

  updateService(id:string, service:FormData){
    return this._http.put<IService>(this.url + `/edit/${id}`, service);
  }
}
