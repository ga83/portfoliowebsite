import { Component, OnInit, ViewChild } from '@angular/core';
import { LinkRow } from '../link-row';
import { TechnologyRow } from '../technology-row';
import { MenuBarComponent } from '../menu-bar/menu-bar.component';
import { GridLayout, Image, LineLayout, ModalGalleryConfig, ModalGalleryRef, ModalGalleryService, PlainGalleryComponent, PlainGalleryStrategy, PlainLibConfig } from '@ks89/angular-modal-gallery';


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

  constructor(
    private modalGalleryService: ModalGalleryService    )
     { 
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
    this.initImages();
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

images: Array<Image>; // init this array with your images

private initImages(): void {
  this.images = [
    new Image(0, {
      img:
        'https://stackblitz.com/files/angular-modal-gallery-v8/github/Ks89/stackblitz-angular-modal-gallery-v8/master/src/assets/images/gallery/img1.jpg',
      extUrl: 'http://www.google.com'
    }),
    new Image(1, {
      img:
        'https://stackblitz.com/files/angular-modal-gallery-v8/github/Ks89/stackblitz-angular-modal-gallery-v8/master/src/assets/images/gallery/img2.jpg',
      description: 'Description 2'
    }),
    new Image(
      2,
      {
        img:
          'https://stackblitz.com/files/angular-modal-gallery-v8/github/Ks89/stackblitz-angular-modal-gallery-v8/master/src/assets/images/gallery/img3.jpg',
        description: 'Description 3',
        extUrl: 'http://www.google.com'
      },
      {
        img:
          'https://stackblitz.com/files/angular-modal-gallery-v8/github/Ks89/stackblitz-angular-modal-gallery-v8/master/src/assets/images/gallery/thumbs/img3.png',
        title: 'custom title 2',
        alt: 'custom alt 2',
        ariaLabel: 'arial label 2'
      }
    ),
    new Image(3, {
      img:
        'https://stackblitz.com/files/angular-modal-gallery-v8/github/Ks89/stackblitz-angular-modal-gallery-v8/master/src/assets/images/gallery/img4.jpg',
      description: 'Description 4',
      extUrl: 'http://www.google.com'
    }),
    new Image(
      4,
      {
        img:
          'https://stackblitz.com/files/angular-modal-gallery-v8/github/Ks89/stackblitz-angular-modal-gallery-v8/master/src/assets/images/gallery/img5.jpg'
      },
      {
        img:
          'https://stackblitz.com/files/angular-modal-gallery-v8/github/Ks89/stackblitz-angular-modal-gallery-v8/master/src/assets/images/gallery/thumbs/img5.jpg'
      }
    )
  ];
}


public  libConfigPlainGalleryGrid: PlainLibConfig = {
  plainGalleryConfig: {
    strategy: PlainGalleryStrategy.GRID,
    layout: new GridLayout({ width: '80px', height: '80px' }, { length: 3, wrap: true })
  }
};



onShow(id: number, index: number, images: Image[] = this.images): void {
  const dialogRef: ModalGalleryRef = this.modalGalleryService.open({
    id,
    images,
    currentImage: images[index]
  }) as ModalGalleryRef;
}

openModal(id: number, imageIndex: number): void {
  const dialogRef: ModalGalleryRef = this.modalGalleryService.open({
    id: id,
    images: this.images,
    currentImage: this.images[imageIndex],
  } as ModalGalleryConfig) as ModalGalleryRef;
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
