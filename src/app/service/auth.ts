import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { env } from '../env/Env';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private http = inject(HttpClient);
  private route = inject(Router);

  env = env;

  registerUser(data: any) {
    this.http.post(`${env.baseUrl}/users/signUp`, data).subscribe((res: any) => {
      if (res.msg == 'done') {
        this.route.navigateByUrl('/login');
      }
    });
  }

  loginUser(data: { email: string; password: string }) {
    this.http.post(`${env.baseUrl}/users/signIn`, data).subscribe((res: any) => {
      if (res.msg == 'done') {
        localStorage.setItem('userToken', res.token);
        this.route.navigateByUrl('/home');
      }
    });
  }
}
