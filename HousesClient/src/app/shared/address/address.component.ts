import { Component, OnInit } from '@angular/core';
import { Address } from '../../common';
import { ControlValueAccessor } from '@angular/forms';
import { noop, CreateAccessor } from '../genericFunctions';
import { NewAddress } from 'src/app/common/models/address';

@Component({
  selector: 'app-address',
  templateUrl: './address.component.html',
  styleUrls: ['./address.component.css'],
  providers: [CreateAccessor(AddressComponent)]
})
export class AddressComponent implements OnInit, ControlValueAccessor {
  private localValue: Address;
  private onTouchedCallback: () => void = noop;
  private onChangeCallback: (_: any) => void = noop;

  ngOnInit() {
    this.localValue = NewAddress();
  }

  get value(): any {
    return this.localValue;
  }

  set value(v: any) {
    if (v == null) {
      this.localValue = NewAddress();
    } else if (v !== this.localValue) {
      this.localValue = v;
      this.onChangeCallback(v);
    }
  }

  writeValue(value: any) {
    if (value == null) {
      this.localValue = NewAddress();
    } else if (value !== this.localValue) {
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
