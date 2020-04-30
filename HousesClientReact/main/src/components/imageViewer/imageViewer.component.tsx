import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight, faChevronLeft, faExpandArrowsAlt } from '@fortawesome/free-solid-svg-icons';

import FullscreenImageViewer from '../fullscreenImageViewer/fullscreenImageViewer.component';

import './imageViewer.style.css';

interface ImageViewerState {
    nextImageIndexs: number[];
    currentImageIndex: number
}

interface ImageViewerProps {
    images: string[];
    propertyID: string;
}

export default class ImageViewer extends React.Component<ImageViewerProps, ImageViewerState> {
    private fullScreenComponent;
    constructor(props) {
        super(props);
        this.state = {
            currentImageIndex: 0,
            nextImageIndexs: [1, 2, 3]
        }
        this.fullScreenComponent = React.createRef();
    }
    //let viewer = null;
    private selectImage(index: number) {
        console.log(index);
        let array: number[] = [];
        let currentIndex: number = index;
        for (let i = 0; i < 3; i++) {
            currentIndex = this.nextImage(currentIndex);
            array.push(currentIndex);
        }
        console.log(array);
        console.log(currentIndex);
        this.setState({
            currentImageIndex: index,
            nextImageIndexs: array
        });
    }

    private goToNextImage = () => this.selectImage(this.nextImage(this.state.currentImageIndex));

    private goToPreviousImage = () => this.selectImage(this.state.currentImageIndex === 0 ? this.props.images.length - 1 : this.state.currentImageIndex - 1);

    private nextImage = (index: number) => this.props.images[index + 1] === undefined ? 0 : index + 1;
    private openFullScreen = () => this.fullScreenComponent.current.open();

    render() {
        return <div className="imageContainer" >
            <div className="mainImageContainer">
                <img alt="" className="mainImage" src={`https://housesstorage.blob.core.windows.net/housestoragecontainer/${this.props.propertyID}/${this.props.images[this.state.currentImageIndex]}`} />
                <div className="fullScreen">
                    <FontAwesomeIcon icon={faExpandArrowsAlt} onClick={this.openFullScreen}></FontAwesomeIcon >
                </div>
            </div >
            <div className="nextImages">
                {this.state.nextImageIndexs.map(index =>
                    <img alt="" src={`https://housesstorage.blob.core.windows.net/housestoragecontainer/${this.props.propertyID}/${this.props.images[index]}`} onClick={() => this.selectImage(index)} draggable="false" />
                )}
            </div>
            <div className="changeImage nextImage" onClick={this.goToNextImage}>
                <FontAwesomeIcon icon={faChevronRight}></FontAwesomeIcon>
            </div>
            <div className="changeImage previousImage" onClick={this.goToPreviousImage} >
                <FontAwesomeIcon icon={faChevronLeft} className="fa" ></FontAwesomeIcon>
            </div >
            <div>
                <FullscreenImageViewer
                    images={this.props.images}
                    propertyID={this.props.propertyID}
                    selectedIndex={this.state.currentImageIndex}
                    ref={this.fullScreenComponent}></FullscreenImageViewer>
            </div>
        </div >
    }
}
