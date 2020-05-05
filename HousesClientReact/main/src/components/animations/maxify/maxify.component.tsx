import React from 'react';
import { CSSTransition } from 'react-transition-group';

import './maxify.style.css';

export class Maxify extends React.Component {

    render = () => <CSSTransition
        in={true}
        appear={true}
        timeout={300}
        classNames="maxify">{this.props.children}</CSSTransition>
}