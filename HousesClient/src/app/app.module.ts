import { NgModule } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects/';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { AppRoutingModule } from './app-routing.module';
import { applicationReducerMap, applicationEffects } from './applicationStore';
import { AppComponent } from './app.component';
import { AccountModule } from './account/account.module';
import { NavbarComponent } from './navbar/navbar.component';
import { HouseThreadComponent } from './house-thread/house-thread.component';
import { RestService } from './rest.service';
import { environment } from '../environments/environment';
import { AddPropertyComponent } from './add-property/add-property.component';
import { SharedModule } from './shared/shared.module';
import { ComponentnameComponent } from './componentname/componentname.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HouseThreadComponent,
    AddPropertyComponent,
    ComponentnameComponent,
  ],
  imports: [
    BrowserModule,
    AccountModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    StoreModule.forRoot(applicationReducerMap),
    StoreDevtoolsModule.instrument({
      maxAge: 25, logOnly: environment.production
    }),
    EffectsModule.forRoot(applicationEffects),
    AppRoutingModule,
    SharedModule
  ],
  providers: [RestService],
  bootstrap: [AppComponent]
})
export class AppModule { }
