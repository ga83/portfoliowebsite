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
import { LinkComponent } from './link/link.component';
import { EmptyMenuBarComponent } from './empty-menu-bar/empty-menu-bar.component';
import { TechnologiesComponent } from './technologies/technologies.component';
import { ContactComponent } from './contact/contact.component';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    GamesComponent,
    LiveWallpapersComponent,
    WorkComponent,
    HomeComponent,
    MenuBarComponent,
    LinkComponent,
    EmptyMenuBarComponent,
    TechnologiesComponent,
    ContactComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    SidebarModule.forRoot(),
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
