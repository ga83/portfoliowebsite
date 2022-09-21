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

  highwayTechnologyRows: TechnologyRow[];
  highwayLinkRows: LinkRow[];
  highwayLink: string = 'https://play.google.com/store/apps/details?id=com.beachcafesoftware.retroracerandroid2'

  menuRows: Array<any>;
  template: string = '';

  constructor() { 
    this.triviaTechnologyRows = [TechnologyRow.typescriptRow, TechnologyRow.angularRow, TechnologyRow.golangRow, TechnologyRow.mysqlRow];
    this.triviaLinkRows = [new LinkRow(LinkRow.dolphinImage, this.triviaLink)];

    this.highwayTechnologyRows = [TechnologyRow.javaRow, TechnologyRow.libgdxRow];
    this.highwayLinkRows = [new LinkRow(LinkRow.playImage, this.highwayLink)];
  }

  ngOnInit() {
//    this.template = 'dolphintrivia';
    this.template = 'highwayrace';
    this.initMenuRows();
  }

  private initMenuRows(): void {
    this.menuRows = [
      /*
      {
        navTitle: 'Dolphin Trivia',
        navTemplate: 'dolphintrivia'
      },
      */
      {
        navTitle: 'Highway Race',
        navTemplate: 'highwayrace'
      }
    ];
  }


}
