import { Component, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule, FormControl } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';


@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit {

  private CONGIGURE_FOR_SERVER: boolean = false;
  private IP: string;
  private PROTOCOL: string;

  private signupUrl: string;
  public contactForm: FormGroup;

  httpOptions = {
    headers: new HttpHeaders({ 'Content-Type' : 'application/x-www-form-urlencoded' })
};

  public email: string;
  public name: string;
  public message: string;


  constructor(
    private http: HttpClient
  ) {
    if (this.CONGIGURE_FOR_SERVER === true) {
      this.IP = 'guyaaltonen.dev';
      this.PROTOCOL = 'https://';
     } else {
       this.IP = 'localhost';
       this.PROTOCOL = 'http://';
     }

     this.signupUrl = this.PROTOCOL + this.IP + ':6969/contact';
   }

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
    let signupData = { 'email' : this.email, 'name' : this.name, 'message' : this.message };
        this.http.post(this.signupUrl, this.getFormUrlEncoded(signupData), this.httpOptions).subscribe(
          (success) => {
            console.log("success: " + JSON.stringify(success));
          },
          (error) => {
            console.log("error: " + JSON.stringify(error));
          }
        );    
  }

    getFormUrlEncoded(toConvert) {
		const formBody = [];
		for (const property in toConvert) {
			const encodedKey = encodeURIComponent(property);
			const encodedValue = encodeURIComponent(toConvert[property]);
			formBody.push(encodedKey + '=' + encodedValue);
		}
		return formBody.join('&');
	}



}
