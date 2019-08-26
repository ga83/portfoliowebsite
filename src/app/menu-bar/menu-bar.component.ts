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

  public selectedString;

  constructor(public router: Router) { }

  ngOnInit() {
    this.selectedString = this.menuRows[0].navTemplate;
  }

  public onChange(row: any): void {
    this.selectedString = row.navTemplate;
    this.selected.emit(row.navTemplate);
  }
}
