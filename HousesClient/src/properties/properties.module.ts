import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { HouseThreadComponent } from './house-thread/house-thread.component';
import { PropertyComponent } from './property/property.component';
import { AddPropertyComponent } from './add-property/add-property.component';
import { SharedModule } from '../shared/shared.module';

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
