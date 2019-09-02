import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-games',
  templateUrl: './games.component.html',
  styleUrls: ['./games.component.scss']
})
export class GamesComponent implements OnInit {

  menuRows: Array<any>;
  template: string = '';

  constructor() { }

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
