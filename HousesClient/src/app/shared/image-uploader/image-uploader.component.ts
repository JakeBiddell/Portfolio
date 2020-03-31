import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { faTrashAlt } from '@fortawesome/free-solid-svg-icons';
import { faPlusSquare } from '@fortawesome/free-regular-svg-icons';
import { ControlValueAccessor } from '@angular/forms';
import { noop, CreateAccessor } from '../genericFunctions';

@Component({
  selector: 'app-image-uploader',
  templateUrl: './image-uploader.component.html',
  styleUrls: ['./image-uploader.component.css'],
  providers: [CreateAccessor(ImageUploaderComponent)]
})
export class ImageUploaderComponent implements AfterViewInit, ControlValueAccessor {
  private localValue: File[] = [];
  private onTouchedCallback: () => void = noop;
  private onChangeCallback: (_: any) => void = noop;
  images: string[] = [];
  faTrashAlt = faTrashAlt;
  faPlusSquare = faPlusSquare;
  openFiles = (event: Event): void => {
    const fileInput: HTMLInputElement = event.target as HTMLInputElement;
    if (fileInput.files && fileInput.files.length) {
      // tslint:disable-next-line: prefer-for-of
      for (let i = 0; i < fileInput.files.length; i++) {
        const reader: FileReader = new FileReader();
        reader.onload = (readerEvent: ProgressEvent<FileReader>) => {
          this.images.push(readerEvent.target.result as string);
        };
        reader.readAsDataURL(fileInput.files[i]);
        this.localValue.push(fileInput.files[i]);
      }
    }
  }
  removeImage = (index: number): void => {
    this.images.splice(index, 1);
    this.localValue.splice(index, 1);
  }
  constructor(private elementRef: ElementRef) { }


  ngAfterViewInit(): void {
    const imageWrapper = this.elementRef.nativeElement.querySelector('#imageWrapper');
    const addImage: HTMLElement = this.elementRef.nativeElement.querySelector('#addImage') as HTMLElement;
    imageWrapper.addEventListener('scroll', (e) => {
      addImage.style.left = (e.target.scrollLeft + 20) + 'px';
    });
  }


  get value(): any {
    return this.localValue;
  }

  set value(v: any) {
    if (v !== this.localValue) {
      this.localValue = v;
    }
  }

  writeValue(value: any) {
    if (value !== this.localValue) {
      this.localValue = value;
    }
  }

  registerOnChange(fn: any) {
    this.onChangeCallback = fn;
  }

  registerOnTouched(fn: any) {
    this.onTouchedCallback = fn;
  }


}
