import React from 'react';
import { Link, Switch, Route, useRouteMatch } from 'react-router-dom';
import {LogIn} from './login/login'

import './account.css'

export default () => {
    let path = useRouteMatch().path;

    return <div className="loginMainPanel">
        <h3 className="accountTitle">House Co.</h3>
        <Link to={`${path}/login`} className="btn btn-primary mr-3">login</Link>
        <Link to={`${path}/register`} className="btn btn-primary">register</Link>

        <Switch>
            <Route path={`${path}/login`}>
                <LogIn></LogIn>
            </Route>
            <Route path={`${path}/register`}>
                <h3>Please select a topic.</h3>
            </Route>
        </Switch>
    </div>
}