import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddressComponent } from './address/address.component';
import { InputComponent } from './input/input.component';
import { FormsModule } from '@angular/forms';



@NgModule({
  declarations: [AddressComponent, InputComponent],
  imports: [
    FormsModule,
    CommonModule
  ],
  exports: [
    InputComponent,
    AddressComponent
  ]
})
export class SharedModule { }
