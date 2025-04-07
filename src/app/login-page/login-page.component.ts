import { Component } from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatSelectModule} from "@angular/material/select";
import {MatInputModule} from "@angular/material/input";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatButton} from "@angular/material/button";
import {ScribblehubCrawlerService} from "../services/scribblehub-crawler.service";
import {Router} from "@angular/router";
import {LoginResponse} from "../services/scribblehub-crawler.service";

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [
    MatSelectModule,
    MatInputModule,
    MatFormFieldModule,
    FormsModule,
    MatButton,
    ReactiveFormsModule,

  ],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent {
  loginForm: FormGroup = this.fb.group({
  email: ['', [Validators.required, Validators.email]],
  password: ['', Validators.required]
});

  constructor(private fb: FormBuilder, private scribblehubServiceCrawler: ScribblehubCrawlerService, private router: Router) {}

  onSubmit(): void {
    if (this.loginForm?.valid) {
      this.scribblehubServiceCrawler
        .loginUserObservable(this.loginForm.value.email, this.loginForm.value.password)
        .subscribe({
          next: (response: LoginResponse) => {
            localStorage.setItem('token', response.token);
            this.router.navigate(['/home']).then(() => {});
          },
          error: (error) => {
            console.error('Login failed', error);
            // Handle login error (e.g., show a message to the user)
          }
        });

      if(localStorage.getItem('token')) {
        this.router.navigate(['/home']);
      }
    }
  }
}
