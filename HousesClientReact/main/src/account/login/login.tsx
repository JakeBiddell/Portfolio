import React from 'react'
import { useDispatch } from 'react-redux';

import './login.css';
import { InputComponent, LoginModel } from '../../common';
import * as AccountActions from '../../store/actions/account.actions';

export default (props) => {

    const dispatch = useDispatch()

    const onChange = (name: string, value: string) =>
        model = { ...model, [name]: value };

    let model: LoginModel;

    return <div className="container" >
        <div className="row" >
            <span id="validationMessage" ></span>
            <InputComponent title="Username" name="Username" onChange={onChange}></InputComponent>
            <InputComponent title="Password" name="Password" type="password" onChange={onChange}></InputComponent>
            <button className="dimondBtn" onClick={() => dispatch(AccountActions.LogIn(model))}><span>Log In</span></button>
        </div>
    </div>
}
