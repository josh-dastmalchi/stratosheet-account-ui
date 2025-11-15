import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginOrRegisterComponent } from './components/login-or-register/login-or-register.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';
import { AccountIndexComponent } from './components/account/account-index/account-index.component';
import { PublicIndexComponent } from './components/public-index/public-index.component';

const routes: Routes = [
  {
    path: '',
    component: PublicIndexComponent,
    title: 'Stratosheet',
    children: [
      {
        path: '',
        title: 'Stratosheet - Log In',
        component: LoginOrRegisterComponent,
      },
      {
        path: 'forgot-password',
        title: 'Stratosheet - Forgot Password',
        component: ForgotPasswordComponent,
      },
      {
        path: 'reset-password',
        title: 'Stratosheet - Reset Password',
        component: ResetPasswordComponent,
      },
    ],
  },

  {
    path: 'account',
    title: 'Stratosheet - Account',
    component: AccountIndexComponent,
    children: [],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
