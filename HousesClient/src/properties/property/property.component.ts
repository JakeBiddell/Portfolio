import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { ApplicationState, PropertyThreadSelectors } from '../../applicationStore';
import { PropertyViewModel } from 'src/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-property',
  templateUrl: './property.component.html',
  styleUrls: ['./property.component.css']
})
export class PropertyComponent implements OnInit {
  property$: Observable<PropertyViewModel>;
  constructor(private store: Store<ApplicationState>) { }

  ngOnInit(): void {
    this.property$  = this.store.select(PropertyThreadSelectors.GetSelectedProperty);
  }

}
