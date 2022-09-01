import { Component, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule, FormControl } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit {

  public contactForm: FormGroup;

  constructor() { }

  ngOnInit() {
    this.initialiseFormGroup();
  }

  private initialiseFormGroup(): void {
    this.contactForm = new FormGroup({
       email: new FormControl(),
       message: new FormControl()
      
      });
  }

  public sendMessage(): void {
    console.log("sendmessage");
  }



}
