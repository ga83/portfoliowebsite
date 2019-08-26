import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { SidebarModule } from 'ng-sidebar';
import { GamesComponent } from './games/games.component';
import { LiveWallpapersComponent } from './live-wallpapers/live-wallpapers.component';
import { WorkComponent } from './work/work.component';
import { HomeComponent } from './home/home.component';
import { MenuBarComponent } from './menu-bar/menu-bar.component';
import { AppLinkAndGithubComponent } from './app-link-and-github/app-link-and-github.component';
import { EmptyMenuBarComponent } from './empty-menu-bar/empty-menu-bar.component';
import { TechnologiesComponent } from './technologies/technologies.component';
import { ContactComponent } from './contact/contact.component';

@NgModule({
  declarations: [
    AppComponent,
    GamesComponent,
    LiveWallpapersComponent,
    WorkComponent,
    HomeComponent,
    MenuBarComponent,
    AppLinkAndGithubComponent,
    EmptyMenuBarComponent,
    TechnologiesComponent,
    ContactComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    SidebarModule.forRoot()
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
