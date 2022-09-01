import { Component, OnInit } from '@angular/core';
import { TechnologyRow } from '../technology-row';
import { LinkRow } from '../link-row';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  technologyRows: TechnologyRow[];
  linkRows: LinkRow[];

  constructor() {
    this.technologyRows = [ TechnologyRow.angularRow, TechnologyRow.golangRow ];

   }

  ngOnInit() {
  }

}
