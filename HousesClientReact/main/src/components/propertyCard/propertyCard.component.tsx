import React from 'react';

import { Property } from 'common';
import { ImageViewer } from 'components';
import css from './propertyCard.style.scss';

interface PropertyCardProps {
    property: Property;
}

interface PropertyCardState {

}

export class PropertyCard extends React.Component<PropertyCardProps, PropertyCardState>{
    constructor(props) {
        super(props);

    }

    render = () =>
        <div className={css.card}>
            <div className={css.images}>
                <ImageViewer images={this.props.property.Images} propertyID={this.props.property.ID}></ImageViewer>
            </div>
            <div className={css.content}>
                <h1 className={css.title}>{this.props.property.Title}</h1>
                <div>
                    <span>{this.props.property.Address.Street}, {this.props.property.Address.Town}, {this.props.property.Address.County},
    {this.props.property.Address.Postcode}</span>
                </div>
                <div className={css.description}>
                    <span>{this.props.property.Description}</span>
                </div>
            </div>
            <div className={css.footer}>
                <div className={css.content}>
                </div>
                <div className={css.price}>
                    <span>£100,000</span>
                </div>
            </div>
        </div>
}