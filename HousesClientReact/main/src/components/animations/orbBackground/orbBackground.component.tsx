import React, { CSSProperties } from 'react';
import styleable from 'react-styleable';

import css from './orbBackground.style.scss';

interface OrbBackgroundProps {
    css?: {
        orbWrapper: string;
        floatingOrb: string;
    }
    className: string;
    style?: CSSProperties
}

interface OrbBackgroundState {
    x: number,
    y: number
}

class OrbBackground extends React.Component<OrbBackgroundProps, OrbBackgroundState> {
    constructor(props) {
        super(props);
        this.state = { x: 0, y: 0 };
        this.UpdateOrb = this.UpdateOrb.bind(this);
    }


    private divElement;
    private hasUpdate: boolean = false;

    private UpdateOrb(e) {
        if (!this.hasUpdate && this.divElement) {
            const rect = this.divElement.getBoundingClientRect()
            if (rect) {
                this.hasUpdate = true;
                this.setState({
                    x: e.clientY - rect.y,
                    y: e.clientX - rect.x
                });
                setTimeout(() => this.hasUpdate = false, 60);
            }
        }
    }

    render() {
        return (
            <div
                className={`${this.props.className} ${this.props.css?.orbWrapper}`}
                onMouseMove={this.UpdateOrb}
                ref={(divElement) => { this.divElement = divElement }}
                style={this.props.style}
            >
                <div className={this.props.css?.floatingOrb} style={{
                    top: `${this.state.x}px`,
                    left: `${this.state.y}px`
                }}></div>
                {this.props.children}
            </div>
        )
    }
}

export default styleable(css)(OrbBackground)