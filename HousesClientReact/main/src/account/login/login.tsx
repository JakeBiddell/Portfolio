import React from 'react';

import './login.css';
import { InputComponent } from '../../common';

export class LogIn extends React.Component {
    constructor(props: any) {
        super(props);
        this.state = { value: '' };

        this.onChange = this.onChange.bind(this);
        this.logIn = this.logIn.bind(this);
    }

    logIn = () => {
        console.log(this.state)
    };

    onChange = (name: string, value: string) =>
        this.setState({ ...this.state, [name]: value })

    render = () => (
        <div className="container" >
            <div className="row" >
                <span id="validationMessage" ></span>
                <InputComponent title="Username" name="Username" onChange={this.onChange}></InputComponent>
                <InputComponent title="Password" name="Password" type="password" onChange={this.onChange}></InputComponent>
                <button className="dimondBtn" onClick={this.logIn}><span>Log In</span></button>
            </div>
        </div>
    )
}
