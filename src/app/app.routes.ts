import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Notfound } from './components/notfound/notfound';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    component: Home,
    title:'Home'
  },
  {
    path: 'about',
    component: About,
    title:'About'
  },
  {
    path: 'login',
    component: Login,
    title:'Login'
  },
  {
    path: 'register',
    component: Register,
     title:'Register'
  },
  {
    path: '**',
    component: Notfound,
  },
];
