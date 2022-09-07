import { Component, OnInit } from '@angular/core';
import { TechnologyRow } from '../technology-row';
import { LinkRow } from '../link-row';


@Component({
  selector: 'app-games',
  templateUrl: './games.component.html',
  styleUrls: ['./games.component.scss']
})
export class GamesComponent implements OnInit {

  triviaTechnologyRows: TechnologyRow[];
  triviaLinkRows: LinkRow[];

  triviaLink: string = 'https://www.dolphintrivia.com';

  menuRows: Array<any>;
  template: string = '';

  constructor() { 
    this.triviaTechnologyRows = [TechnologyRow.angularRow, TechnologyRow.golangRow, TechnologyRow.mysqlRow];
    this.triviaLinkRows = [new LinkRow(LinkRow.dolphinImage, this.triviaLink)];

  }

  ngOnInit() {
    this.template = 'dolphintrivia';
    this.initMenuRows();
  }

  private initMenuRows(): void {
    this.menuRows = [

      /*
      {
        navTitle: 'Highway Race',
        navTemplate: 'highwayrace'
      },
      */

      {
        navTitle: 'Trivia Plus',
        navTemplate: 'dolphintrivia'
      }
    ];
  }


}
