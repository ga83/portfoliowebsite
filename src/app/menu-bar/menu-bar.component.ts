import { Component, OnInit, Output } from '@angular/core';
import { Input } from '@angular/core';
import { Router } from '@angular/router';
import { EventEmitter } from '@angular/core';

@Component({
  selector: 'app-menu-bar',
  templateUrl: './menu-bar.component.html',
  styleUrls: ['./menu-bar.component.scss']
})
export class MenuBarComponent implements OnInit {

  @Input()
  public menuRows: Array<any>;

  @Output()
  public selected = new EventEmitter();

  constructor(public router: Router) { }

  ngOnInit() {

  }

  public onChange(row: any): void {
    console.log("onChange clicked");
    this.selected.emit(row.navTemplate);
  }


}
