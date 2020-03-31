import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Actions } from '@ngrx/effects';
import { Observable } from 'rxjs';
import { UserSelectors, ApplicationState, UserActions } from '../applicationStore';
import { User } from '../common';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})

export class NavbarComponent implements OnInit {
  user$: Observable<User>;
  isLoggedIn$: Observable<boolean>;
  JSON = JSON;
  constructor(private actions$: Actions, private store: Store<ApplicationState>) {

  }

  ngOnInit(): void {
    this.store.dispatch(new UserActions.GetUser());
    this.user$ = this.store.select(UserSelectors.GetUser);
    this.isLoggedIn$ = this.store.select(UserSelectors.GetUserLoggedIn);
    console.log('hi');
  }

}
