import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';

import './fullscreenImageViewer.style.css';

interface FullscreenImageViewerProps {
    images: string[];
    propertyID: string;
    selectedIndex: number;
}

interface FullscreenImageViewerState {
    isVisible: boolean;
    selectedIndex: number;
    isOpen: boolean;
}

export default class FullscreenImageViewer extends React.Component<FullscreenImageViewerProps, FullscreenImageViewerState> {

    constructor(props) {
        super(props);
        this.state = ({
            isVisible: false,
            selectedIndex: props.selectedIndex,
            isOpen: false,
        });
    }

    componentDidMount() {
        document.addEventListener("keydown", this.keypress, false);
    }

    componentWillUnmount() {
        document.removeEventListener("keydown", this.keypress);
    }

    private keypress = (event) => event.keyCode === 27 && this.close();

    private selectImage = (index: number) => this.setState({ selectedIndex: index });

    public open() {
        this.setState({ isOpen: true, isVisible: false });
        setTimeout(() => this.setState({ isVisible: true }), 1);
    }

    public close = () => {
        this.setState({ isVisible: false });
        setTimeout(() => this.setState({ isOpen: false, }), 750);
    }

    render() {
        if (!this.state.isOpen)
            return <div></div>
        else
            return <div className={`fullscreenContainer ${this.state.isVisible ? "open" : ""}`} >
                <div className="content">
                    <img className="fullScreenMainImage" src={`https://housesstorage.blob.core.windows.net/housestoragecontainer/${this.props.propertyID}/${this.props.images[this.state.selectedIndex]}`} draggable="false" />
                    <div className="imageSelector">
                        <div className="imageSelectorContainer">
                            <div className="padder" style=
                                {
                                    {
                                        width: `calc(10050vw - (${((this.state.selectedIndex + 1) * 25)}px + ${((this.state.selectedIndex + 0.5) * 20)}vh))`
                                    }
                                }>
                            </div>
                            {
                                this.props.images.map((val, index) =>
                                    <img onClick={() => this.selectImage(index)} src={`https://housesstorage.blob.core.windows.net/housestoragecontainer/${this.props.propertyID}/${val}`} draggable="false" />
                                )
                            }
                        </div>
                        <div>.</div>
                        <span className="indexer">{this.state.selectedIndex + 1}/{this.props.images.length}</span>
                    </div>
                </div>
                <div className="exit" onClick={this.close}>
                    <FontAwesomeIcon icon={faTimes}></FontAwesomeIcon>
                </div >
            </div >
    }
}