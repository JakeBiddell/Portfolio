import React from 'react';
import { useSelector } from 'react-redux';

import { Property } from 'common';
import { PropertyCard } from 'components';
import { propertyThreadSelectors } from 'store';

import './propertyThread.css'

export default () => {
    const properties$: Property[] = useSelector(state => propertyThreadSelectors.GetProperties(state));

    return <div id="threadPage">
        {
            properties$.map((property: Property) => <PropertyCard property={property}></PropertyCard>)
        }
    </div>
}
