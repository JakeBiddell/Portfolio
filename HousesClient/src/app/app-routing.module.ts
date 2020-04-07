import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AccountComponent } from '../account/account.component';
import { RegisterComponent } from '../account/register/register.component';
import { LoginComponent } from '../account/login/login.component';


const routes: Routes = [
  {
    path: 'account',
    component: AccountComponent,
    children: [
      { path: 'register', component: RegisterComponent, outlet: 'account' },
      { path: 'login', component: LoginComponent, outlet: 'account' },
    ]
  },
  {
    path: 'Properties',
    loadChildren: '../properties/properties.module#PropertiesModule',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
