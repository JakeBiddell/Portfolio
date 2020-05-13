import React from 'react';

import DateMenu from './dateMenu/dateMenu';

interface DatePickerButtonProps {

}

interface DatePickerButtonState {
    isMenuOpen: boolean;
}

export class DatePickerButton extends React.Component<DatePickerButtonProps, DatePickerButtonState> {
    constructor(props) {
        super(props);
        this.state = ({
            isMenuOpen: false,
        })
    }
    public DateTime: Date = new Date();

    render = () =>
        <div>
            <button onClick={() => this.setState({ isMenuOpen: !this.state.isMenuOpen })}>{this.DateTime.toDateString()}</button>
            {this.state.isMenuOpen && <DateMenu></DateMenu>}
        </div>
}
