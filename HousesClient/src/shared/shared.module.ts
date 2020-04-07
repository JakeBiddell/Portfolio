import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddressComponent } from './address/address.component';
import { InputComponent } from './input/input.component';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from './button/button.component';
import { ImageUploaderComponent } from './image-uploader/image-uploader.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { SpinnerComponent } from './spinner/spinner.component';
import { ImageViewerComponent } from './image-viewer/image-viewer.component';
import { FullscreenImageViewerComponent } from './fullscreen-image-viewer/fullscreen-image-viewer.component';
import { MortgageCalculatorComponent } from './mortgage-calculator/mortgage-calculator.component';



@NgModule({
  declarations: [
    AddressComponent,
    InputComponent,
    ButtonComponent,
    ImageUploaderComponent,
    SpinnerComponent,
    ImageViewerComponent,
    FullscreenImageViewerComponent,
    MortgageCalculatorComponent
  ],
  imports: [
    FormsModule,
    CommonModule,
    FontAwesomeModule
  ],
  exports: [
    InputComponent,
    AddressComponent,
    ImageUploaderComponent,
    FontAwesomeModule,
    SpinnerComponent,
    ImageViewerComponent
  ]
})
export class SharedModule { }
