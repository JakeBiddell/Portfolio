import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AccountComponent } from './account/account.component';
import { RegisterComponent } from './account/register/register.component';
import { LoginComponent } from './account/login/login.component';
import { AddPropertyComponent } from './add-property/add-property.component';
import { HouseThreadComponent } from './house-thread/house-thread.component';


const routes: Routes = [
  {
    path: 'account',
    component: AccountComponent,
    children: [
      { path: 'register', component: RegisterComponent, outlet: 'account' },
      { path: 'login', component: LoginComponent, outlet: 'account' },
    ]
  },
  { path: 'AddProperty', component: AddPropertyComponent },
  { path: 'PropertyThread', component: HouseThreadComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
