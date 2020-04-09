import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AddPropertyComponent } from './add-property/add-property.component';
import { HouseThreadComponent } from './house-thread/house-thread.component';
import { PropertyComponent } from './property/property.component';
import { SharedModule } from 'src/shared/shared.module';

const routes: Routes = [
  { path: '', component: HouseThreadComponent },
  { path: 'New', component: AddPropertyComponent },
  { path: ':propertyId', component: PropertyComponent },
];

@NgModule({
  declarations: [
    HouseThreadComponent,
    AddPropertyComponent,
    PropertyComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    SharedModule
  ],
  providers: []
})
export class PropertiesModule { }
