import React from 'react';
import { Link } from 'react-router-dom';

import './navbar.css';

export default () => {
    return <nav className="navbar navbar-expand-lg navbar-light">
        <a className="navbar-brand">Navbar</a>
        <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mr-auto">
                <li className="nav-item active">
                    <a className="nav-link" href="/">Home <span className="sr-only">(current)</span></a>
                </li>
                <li className="nav-item">
                    <Link className="nav-link" to="/account">Account</Link>
                </li>
                {/* <li className="nav-item">
                    <Link className="nav-link" to="/Properties/New">Add House</Link>
                </li> */}
                <li className="nav-item">
                    <Link className="nav-link" to="/Properties">Property Thread</Link>
                </li>
            </ul>
        </div>
    </nav>
}
