import React from 'react';
import { Switch, Route } from 'react-router-dom';
import Account from '../account/account';
import { PropertyThread } from '../properties';
import { useDispatch } from 'react-redux';
import { PropertyThreadActions } from '../store';
import TestPage from '../Testing/TestPage';

export default () => {
    const dispatch = useDispatch();
    return <Switch>
        <Route path="/account">
            <Account></Account>
        </Route>
        <Route path="/Properties" onEnter={dispatch(PropertyThreadActions.Load())}>
            <PropertyThread></PropertyThread>
        </Route>
        <Route path="dyuas">
            <div><span>home</span></div>
        </Route>
        <Route path="/test">
            <TestPage></TestPage>
        </Route>
    </Switch>
}