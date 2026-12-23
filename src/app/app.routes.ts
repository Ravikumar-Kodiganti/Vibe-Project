import { Routes } from '@angular/router';

import { PasswordComponent } from './pages/password/password';       // .component suffix
import { SignupPage } from './pages/signup-page/signup-page';     // .component suffix
import { Loginpage } from './pages/loginpage/loginpage';           // .component suffix
import { HomeComponent } from './features/home/homepage/home/home';


                // .component suffix + rename for convention

export const routes: Routes = [
  { path: '',             redirectTo: '/login', pathMatch: 'full' },       // changed – login is more common default
  { path: 'login',        component: Loginpage },
  { path: 'signup',       component: SignupPage },
  { path: 'password',     component: PasswordComponent },
  { path: 'test123',      component: PasswordComponent },                 // probably temporary – keep if needed
  { path: 'home',         component: HomeComponent},

  // Catch-all should be LAST
  { path: '**',           redirectTo: '/login' }                          // better than /signup for most apps
];