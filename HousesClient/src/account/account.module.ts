import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';
import { AccountComponent } from './account.component';
import { AppRoutingModule } from '../app/app-routing.module';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';
import { AddressComponent } from '../shared/address/address.component';


@NgModule({
  declarations: [RegisterComponent, LoginComponent, AccountComponent],
  imports: [
    CommonModule,
    AppRoutingModule,
    FormsModule,
    SharedModule
  ],
  exports: [
    AccountComponent
  ]
})
export class AccountModule { }
