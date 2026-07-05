import React from 'react';
import PricingFeatuer from './PricingFeatuer';

const PricingCard = ({pricing}) => {
    console.log(pricing);

    const {name , price , description , features} = pricing;

    return (
        <div className='flex flex-col --color-base-100 p-8 text-center inset-shadow-sm inset-shadow-gray-500'>
            {/* Card header */}

            <div>
                <div>
                    <p className='pb-3 text-[18px]'>{description} </p>
                <h3 className='text-4xl font-bold'>{name}</h3>
                <h4 className='text-xl relative left-16 -top-2.5'>{price}</h4>
                </div>
                <div className='flex-1'>
                    {
                        features.map((feature , index) =>
                             <PricingFeatuer 
                             feature={feature} key={index}>

                             </PricingFeatuer>)
                    }
                </div>
                <button className='btn w-full mt-6'> Sub</button>
            </div>
        </div>
    );
};

export default PricingCard;