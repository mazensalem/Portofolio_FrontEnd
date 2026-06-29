import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";
import { AboutServices } from '../../core/services/about.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  title!: string;

  constructor (private _aboutService:AboutServices, private _cdr:ChangeDetectorRef){}
  ngOnInit(): void {
    
    this._aboutService.getCurrentAbout().subscribe(
      data => {
        this.title = data.title;
        this._cdr.detectChanges();
      }
    )

  }
  
}
