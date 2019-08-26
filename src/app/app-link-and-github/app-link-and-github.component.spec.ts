import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AppLinkAndGithubComponent } from './app-link-and-github.component';

describe('AppLinkAndGithubComponent', () => {
  let component: AppLinkAndGithubComponent;
  let fixture: ComponentFixture<AppLinkAndGithubComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AppLinkAndGithubComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AppLinkAndGithubComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
