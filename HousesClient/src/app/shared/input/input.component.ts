import { Component, Input } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
import { CreateAccessor, noop } from '../genericFunctions';

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: [ './input.component.css' ],
  providers: [ CreateAccessor(InputComponent) ]
})
export class InputComponent implements ControlValueAccessor {
  @Input() title: string;
  @Input() type = 'text';
  private localValue: any = '';
  private onTouchedCallback: () => void = noop;
  private onChangeCallback: (_: any) => void = noop;
  get value(): any {
    return this.localValue;
  }

  set value(v: any) {
    if (v !== this.localValue) {
      this.localValue = v;
      this.onChangeCallback(v);
      this.onTouchedCallback();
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
