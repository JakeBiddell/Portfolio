import React from 'react';
import { Switch, Route } from 'react-router-dom';
import Account from '../account/account';

export default () =>
    <Switch>
        <Route path="/account">
            <Account></Account>
        </Route>
        <Route path="/Properties/New">
            <div><span>user</span></div>
        </Route>
        <Route path="dyuas">
            <div><span>home</span></div>
        </Route>
    </Switch>