import {Component, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatSelectModule} from "@angular/material/select";
import {MatInputModule} from "@angular/material/input";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatButton, MatButtonModule} from "@angular/material/button";
import {ScribblehubCrawlerService} from "../services/scribblehub-crawler.service";
import {Router} from "@angular/router";
import {LoginResponse} from "../services/scribblehub-crawler.service";
import CanvasShapeDrawer from "../../common/canvasShapes";
import {
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';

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
    MatButtonModule,
  ],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent implements OnInit {
  readonly dialog = inject(MatDialog);

  loginForm: FormGroup = this.fb.group({
  email: ['', [Validators.required, Validators.email]],
  password: ['', Validators.required]
});

  constructor(private fb: FormBuilder, private scribblehubServiceCrawler: ScribblehubCrawlerService, private router: Router) {}

  ngOnInit(): void {
    if(typeof document !== 'undefined') {
      this.adjustCanvasSize();
      window.addEventListener('resize', () => this.adjustCanvasSize());
    }
  }

  openDialog(enterAnimationDuration: string, exitAnimationDuration: string ): void {
    // this.dialog.open()(
    //   LoginPageComponent,
    //   {
    //     width: '300px',
    //     enterAnimationDuration,
    //     exitAnimationDuration,
    //   }
    // );
  }

  adjustCanvasSize() {
    const canvas = document.getElementById('login-canvas') as HTMLCanvasElement;

    if(canvas) {
      const ctx = canvas.getContext('2d');


      if (ctx) {
        const dpr = window.devicePixelRatio || 1;
        CanvasShapeDrawer.scaleCanvas(canvas, dpr, ctx);

        const centerX = canvas.width / 2;
        const customY = canvas.height / 1.05;
        CanvasShapeDrawer.drawLog(ctx, centerX, customY, 200, 50, Math.PI / 13);
        CanvasShapeDrawer.drawLog(ctx, centerX, customY, 200, 50, Math.PI / -13);
        CanvasShapeDrawer.drawFlame(ctx, centerX, customY - 90, 100, 100, 'orange', true, 'red');
        CanvasShapeDrawer.drawFlame(ctx, centerX, customY - 75, 50, 50, 'white', true, 'white');
      }
    }
  }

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
