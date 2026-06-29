import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IAbout } from '../models/about';

@Injectable({
  providedIn: 'root',
})
export class AboutServices {
  constructor (private _http:HttpClient){}
  private url = 'http://localhost:3000/about';

  getCurrentAbout(){
    return this._http.get<IAbout>(this.url + '/active');
  }

}
