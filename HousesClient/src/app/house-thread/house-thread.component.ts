import { Component, OnInit, AfterViewInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { ApplicationState, PropertyThreadActions, PropertyThreadSelectors } from '../applicationStore';
import { PropertyViewModel } from '../common';

@Component({
  selector: 'app-house-thread',
  templateUrl: './house-thread.component.html',
  styleUrls: ['./house-thread.component.css']
})
export class HouseThreadComponent implements OnInit {
  properties$: Observable<PropertyViewModel[]>;
  loading$: Observable<boolean>;
  constructor(private store: Store<ApplicationState>) { }

  ngOnInit(): void {
    this.store.dispatch(new PropertyThreadActions.Load());
    this.loading$ = this.store.select(PropertyThreadSelectors.GetPropertyThreadLoading);
    this.properties$ = this.store.select(PropertyThreadSelectors.GetPropertyThreadEntities);
  }

}
