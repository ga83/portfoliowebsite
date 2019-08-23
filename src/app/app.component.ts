import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'PortfolioWebsite';


  constructor(private router: Router) {
    //
  }

  public openHome(): void {
    this.router.navigate(['']);
  }

  public openGames(): void {
    this.router.navigate(['games']);
  }

  public openLiveWallpapers(): void {
    this.router.navigate(['livewallpapers']);
  }

  public openWork(): void {
    this.router.navigate(['work']);
  }



}
