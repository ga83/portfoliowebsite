import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-app-link-and-github',
  templateUrl: './app-link-and-github.component.html',
  styleUrls: ['./app-link-and-github.component.scss']
})
export class AppLinkAndGithubComponent implements OnInit {

  @Input()
  appLink: string;

  @Input()
  sourceLink: string;

  constructor() { }

  ngOnInit() {
  }

}
