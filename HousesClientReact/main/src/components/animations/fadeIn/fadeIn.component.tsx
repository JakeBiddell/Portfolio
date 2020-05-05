import React from 'react';
import { CSSTransition } from 'react-transition-group';

import './fadeIn.style.css';

export class FadeIn extends React.Component {
    render = () =>
        <CSSTransition
            in={true}
            appear={true}
            exit={true}
            timeout={350}
            classNames="fade"
        >
            {this.props.children}
        </CSSTransition>
}