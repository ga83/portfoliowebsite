import { Component, OnInit, ViewChild } from '@angular/core';
import { LinkRow } from '../link-row';
import { TechnologyRow } from '../technology-row';
import { MenuBarComponent } from '../menu-bar/menu-bar.component';


@Component({
  selector: 'app-live-wallpapers',
  templateUrl: './live-wallpapers.component.html',
  styleUrls: ['./live-wallpapers.component.scss']
})
export class LiveWallpapersComponent implements OnInit {


  kenshoTechnologyRows: TechnologyRow[];
  kenshoLinkRows: LinkRow[];
  kenshoPlayLink: string = 'https://play.google.com/store/apps/details?id=com.beachcafesoftware.kensholite';
  kenshoGitlabLink: string = 'https://gitlab.com/ga83/kensholite';

  bokehTechnologyRows: TechnologyRow[];
  bokehLinkRows: LinkRow[];
  bokehPlayLink: string = 'https://play.google.com/store/apps/details?id=com.beachcafesoftware.bokeh';
  bokehGitlabLink: string = 'https://gitlab.com/ga83/bokehwallpaper';

  ribbonsTechnologyRows: TechnologyRow[];
  ribbonsLinkRows: LinkRow[];
  ribbonsPlayLink: string = 'https://play.google.com/store/apps/details?id=com.beachcafesoftware.ribbons';
  ribbonsGitlabLink: string = 'https://gitlab.com/ga83/ribbons';

  collageTechnologyRows: TechnologyRow[];
  collageLinkRows: LinkRow[];
  collagePlayLink: string = 'https://play.google.com/store/apps/details?id=com.tuxware.collage';
  collageGitlabLink: string = 'https://gitlab.com/ga83/collagewallpaper';

  tilesTechnologyRows: TechnologyRow[];
  tilesLinkRows: LinkRow[];
  tilesPlayLink: string = 'https://play.google.com/store/apps/details?id=com.tuxware.mesh';
  tilesGitlabLink: string = 'https://gitlab.com/ga83/tiles';

  nasaTechnologyRows: TechnologyRow[];
  nasaLinkRows: LinkRow[];
  nasaPlayLink: string = 'https://play.google.com/store/apps/details?id=com.tux.nasaapodmuzei';
  nasaGitlabLink: string = 'https://gitlab.com/ga83/nasaapodmuzei';

  citiesTechnologyRows: TechnologyRow[];
  citiesLinkRows: LinkRow[];
  citiesPlayLink: string = 'https://play.google.com/store/apps/details?id=tux.com.citiesmuzei';
  citiesGitlabLink: string = 'https://gitlab.com/ga83/citiesmuzei';

  menuRows: Array<any>;
  template: string = '';

  constructor() { 
    this.kenshoTechnologyRows = [TechnologyRow.javaRow, TechnologyRow.libgdxRow, TechnologyRow.openGlRow];
    this.kenshoLinkRows = [new LinkRow(LinkRow.playImage, this.kenshoPlayLink), new LinkRow(LinkRow.gitlabImage, this.kenshoGitlabLink)];

    this.bokehTechnologyRows = [TechnologyRow.javaRow, TechnologyRow.libgdxRow, TechnologyRow.openGlRow];
    this.bokehLinkRows = [new LinkRow(LinkRow.playImage, this.bokehPlayLink), new LinkRow(LinkRow.gitlabImage, this.bokehGitlabLink)];

    this.ribbonsTechnologyRows = [TechnologyRow.javaRow, TechnologyRow.libgdxRow, TechnologyRow.openGlRow];
    this.ribbonsLinkRows = [new LinkRow(LinkRow.playImage, this.ribbonsPlayLink), new LinkRow(LinkRow.gitlabImage, this.ribbonsGitlabLink)];

    this.collageTechnologyRows = [TechnologyRow.javaRow, TechnologyRow.libgdxRow, TechnologyRow.openGlRow];
    this.collageLinkRows = [new LinkRow(LinkRow.playImage, this.collagePlayLink), new LinkRow(LinkRow.gitlabImage, this.collageGitlabLink)];

    this.tilesTechnologyRows = [TechnologyRow.javaRow, TechnologyRow.libgdxRow, TechnologyRow.openGlRow];
    this.tilesLinkRows = [new LinkRow(LinkRow.playImage, this.tilesPlayLink), new LinkRow(LinkRow.gitlabImage, this.tilesGitlabLink)];

    this.nasaTechnologyRows = [TechnologyRow.javaRow];
    this.nasaLinkRows = [new LinkRow(LinkRow.playImage, this.nasaPlayLink), new LinkRow(LinkRow.gitlabImage, this.nasaGitlabLink)];

    this.citiesTechnologyRows = [TechnologyRow.javaRow, TechnologyRow.phpRow, TechnologyRow.mysqlRow];
    this.citiesLinkRows = [new LinkRow(LinkRow.playImage, this.citiesPlayLink), new LinkRow(LinkRow.gitlabImage, this.citiesGitlabLink)];
  }

  ngOnInit() {
    this.template = 'kensho';
    this.initMenuRows();
  }

  public player: any;

  public playerVars: any;

  public ribbonsid: string[] = [
    'VGurAeKZSng', 
    'gzaMzS7P5b0', 
  'Sqc70DoygmE'
];

public bokehid: string[] = [
  't9hwvy8ki1g'
];

public kenshoid: string[] = [
  't9hwvy8ki1g',
  't9hwvy8ki1g'
];

public collageid: string[] = [
  'BqH7UK2RXqc', 
  '0dl6gYeELTI', 
'8CbS41xcfEw'
];

public tilesid: string[] = [
  'dUcO3uJlcEU', 
  'p25-IsmiPz0', 
'to-j0kEbFtE',
'BR3OtfNzVmI',
'vasBvciHNxw',
'W0N54FkvpX4'
];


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
        navTitle: 'Kensho',
        navTemplate: 'kensho'
      },
      {
        navTitle: 'Bokeh',
        navTemplate: 'bokeh'
      },
      {
        navTitle: 'Ribbons',
        navTemplate: 'ribbons'
      },
      {
        navTitle: 'Collage',
        navTemplate: 'collage'
      },
      {
        navTitle: 'Tiles',
        navTemplate: 'tiles'
      },
      {
        navTitle: 'NASA APOD',
        navTemplate: 'muzei_nasa'
      },
      {
        navTitle: 'World Cities',
        navTemplate: 'muzei_cities'
      },
    ];
  }
}
