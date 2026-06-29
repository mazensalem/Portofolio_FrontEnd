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
}
