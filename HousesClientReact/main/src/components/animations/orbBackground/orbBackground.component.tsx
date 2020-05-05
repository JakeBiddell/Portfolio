import React, { CSSProperties } from 'react';

import './orbBackground.style.css';

interface OrbBackgroundProps {
    className: string;
    style?: CSSProperties
}

interface OrbBackgroundState {
    x: number,
    y: number
}

export class OrbBackground extends React.Component<OrbBackgroundProps, OrbBackgroundState> {
    constructor(props) {
        super(props);
        this.state = { x: 0, y: 0 };
        this.UpdateOrb = this.UpdateOrb.bind(this);
    }


    private divElement;
    private hasUpdate: boolean = false;

    private UpdateOrb(e) {
        console.log("foo");
        if (!this.hasUpdate && this.divElement) {
            const rect = this.divElement.getBoundingClientRect()
            if (rect) {
                this.hasUpdate = true;
                this.setState({
                    x: e.clientY - rect.y + window.scrollY,
                    y: e.clientX - rect.x + window.scrollX
                });
                setTimeout(() => this.hasUpdate = false, 60);
            }
        }
    }

    render() {
        return (
            <div
                className={this.props.className + " orbWrapper"}
                onMouseMove={this.UpdateOrb}
                ref={(divElement) => { this.divElement = divElement }}
                style={this.props.style}
            >
                <div className="floatingOrb" style={{
                    top: `${this.state.x}px`,
                    left: `${this.state.y}px`
                }}></div>
                {this.props.children}
            </div>
        )
    }
}