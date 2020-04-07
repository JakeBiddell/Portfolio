import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { AddPropertyModel, NewAddProperty } from '../../common';
import { ApplicationState, PropertyActions, PropertySelectors } from '../../applicationStore';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-add-property',
  templateUrl: './add-property.component.html',
  styleUrls: ['./add-property.component.css']
})
export class AddPropertyComponent implements OnInit {
  property: AddPropertyModel = NewAddProperty();
  loading$: Observable<boolean>;
  images: File[] = [];
  saveProperty = () => {
    console.log(this.property);
    this.store.dispatch(new PropertyActions.AddProperty(this.property, this.images));
  }
  constructor(private store: Store<ApplicationState>) { }

  ngOnInit(): void {
    this.loading$ = this.store.select(PropertySelectors.GetPropertyLoading);
  }

}
