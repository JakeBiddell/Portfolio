import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight, faChevronLeft, faExpandArrowsAlt } from '@fortawesome/free-solid-svg-icons';

import {FullscreenImageViewer} from 'components';

import css from './imageViewer.style.scss';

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
        let array: number[] = [];
        let currentIndex: number = index;
        for (let i = 0; i < 3; i++) {
            currentIndex = this.nextImage(currentIndex);
            array.push(currentIndex);
        }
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
        const baseurl = 'https://housesstorage.blob.core.windows.net/housestoragecontainer/' + this.props.propertyID + "/";
        return <div className={css.imageContainer} >
            <div className={css.mainImageContainer}>
                <img alt="" className={css.mainImage} src={baseurl + this.props.images[this.state.currentImageIndex]} />
                <div className={css.fullScreen}>
                    <FontAwesomeIcon icon={faExpandArrowsAlt} onClick={this.openFullScreen}></FontAwesomeIcon >
                </div>
            </div >
            <div className={css.nextImages}>
                {this.state.nextImageIndexs.map(index =>
                    <img alt="" src={baseurl + this.props.images[index]} onClick={() => this.selectImage(index)} draggable={false} />
                )}
            </div>
            <div className={`${css.changeImage} ${css.nextImage}`} onClick={this.goToNextImage}>
                <FontAwesomeIcon icon={faChevronRight}></FontAwesomeIcon>
            </div>
            <div className={`${css.changeImage} ${css.previousImage}`} onClick={this.goToPreviousImage} >
                <FontAwesomeIcon icon={faChevronLeft} className={css.faIcon + "fa"}></FontAwesomeIcon>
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
