import { CircleCheckBig } from 'lucide-react';
import React from 'react';

const PricingFeatuer = ({feature}) => {
    return (
        <div>
            <p className='flex mt-2.5'><CircleCheckBig className='mr-3'></CircleCheckBig> {feature}</p>
        </div>
    );
};

export default PricingFeatuer;