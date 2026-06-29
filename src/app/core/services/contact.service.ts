import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IContact } from '../models/contact';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  constructor (private _http:HttpClient) {}
  private url = "http://localhost:3000/contact";
  
  Send(body: IContact){
    return this._http.post<IContact>(this.url + "/add", {...body, Date: (new Date()).toDateString()});
  }
}
