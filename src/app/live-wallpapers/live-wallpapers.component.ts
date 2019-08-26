import { Component, OnInit, ViewChild } from '@angular/core';
import { MenuBarComponent } from '../menu-bar/menu-bar.component';

@Component({
  selector: 'app-live-wallpapers',
  templateUrl: './live-wallpapers.component.html',
  styleUrls: ['./live-wallpapers.component.scss']
})
export class LiveWallpapersComponent implements OnInit {

  menuRows: Array<any>;
  template: string = '';

  constructor() { }

  ngOnInit() {
    this.template = 'kensho';
    this.initMenuRows();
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
