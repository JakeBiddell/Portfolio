import React from 'react';
import { useSelector } from 'react-redux';

import { Property } from '../../common';
import { propertyThreadSelectors } from '../../store';
import { ImageViewer } from '../../components';

import './propertyThread.css'

export default () => {
    const properties$: Property[] = useSelector(state => propertyThreadSelectors.GetProperties(state));

    return <div id="threadPage">
        {
            properties$.map((property: Property) =>
                <div className="propertyCard">
                    <div className="cardImages">
                        <ImageViewer images={property.Images} propertyID={property.ID}></ImageViewer>
                    </div>
                    <div className="cardContent">
                        <h1 className="cardTitle">{property.Title}</h1>
                        <div>
                            <span>{property.Address.Street}, {property.Address.Town}, {property.Address.County},
                    {property.Address.Postcode}</span>
                        </div>
                        <div className="cardDescription">
                            <span>{property.Description}</span>
                        </div>
                    </div>
                    <div className="cardFooter">
                        <div className="contentFooter">
                        </div>
                        <div className="cardPrice">
                            <span>£100,000</span>
                        </div>
                    </div>
                </div>
            )
        }
    </div>
}
