import React from 'react';

import './input.component.css';

interface InputProps {
    title: string;
    value?: string;
    type?: string;
    name: string;
    onChange: (name: string, value: string) => void;
}

export class InputComponent extends React.Component<InputProps, {}> {

    constructor(props: any) {
        super(props);
        this.state = { value: '' };

        this.onChange = this.onChange.bind(this);
    }

    onChange = (event: React.ChangeEvent) =>
        this.props.onChange(event.target.getAttribute('name') ?? "", (event.target as HTMLTextAreaElement).value);

    render = () =>
        <div className="inputGroup">
            <div className="inputGroupBegin">
                <span>{this.props.title}</span>
            </div>
            <div className="inputGroupContent">
                <input
                    className="inputGroupText"
                    value={this.props.value}
                    name={this.props.name}
                    type={this.props.type ?? "text"}
                    onChange={this.onChange}
                />
            </div>
        </div>
}

export { }
