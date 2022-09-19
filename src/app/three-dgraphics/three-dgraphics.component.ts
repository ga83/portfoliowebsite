import { Component, OnInit } from '@angular/core';
import { LinkRow } from '../link-row';
import { TechnologyRow } from '../technology-row';

@Component({
  selector: 'app-three-dgraphics',
  templateUrl: './three-dgraphics.component.html',
  styleUrls: ['./three-dgraphics.component.scss']
})
export class ThreeDGraphicsComponent implements OnInit {

  modelTechnologyRows: TechnologyRow[];
  modelLinkRows: LinkRow[];
  modelLink: string = 'https://www.turbosquid.com/Search/Artists/guardian2600';

  animationTechnologyRows: TechnologyRow[];
  animationLinkRows: LinkRow[];
  animationLink: string = 'https://www.youtube.com/channel/UCrL79ftzaGIDwgf6IZ7Y2pw';

  menuRows: Array<any>;
  template: string = '';

  public id: string[] = [ "TJZ9GhS4y4A", "j6-Lthdlbdk", "X1VWJ3fX2ik", "gF6lRuaFmZM", "GOK5fGA87_I", "r-gGkgW6QSI" ];


  player: any;
  playerVars: any;


  constructor() { 
    this.modelTechnologyRows = [TechnologyRow.blenderRow];
    this.modelLinkRows = [new LinkRow(LinkRow.turbosquidImage, this.modelLink)];

    this.animationTechnologyRows = [TechnologyRow.blenderRow];
    this.animationLinkRows = [new LinkRow(LinkRow.youtubeImage, this.animationLink)];

  }

  ngOnInit() {
    this.template = 'models';
    this.initMenuRows();
  }

  savePlayer(player) {
    this.player = player;
    console.log("player instance", player);
  }
  onStateChange(event) {
    console.log("player state", event.data);
  }

  private initMenuRows(): void {
    this.menuRows = [
      {
        navTitle: 'Models',
        navTemplate: 'models'
      },
      {
        navTitle: 'Animation',
        navTemplate: 'animation'
      },
    ];
  }

}
