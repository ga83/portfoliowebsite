import { Component, OnInit } from '@angular/core';
import { TechnologyRow } from '../technology-row';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  technologyRows: TechnologyRow[];

  constructor() {
    this.technologyRows = [
      { image: 'logo-angular.png',
        link: 'https://angular.io/' }
    ];

   }

  ngOnInit() {
  }

}
