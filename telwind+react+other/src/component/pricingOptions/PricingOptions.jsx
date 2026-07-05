import React from 'react';
import { use } from 'react';
import PricingCard from '../pricingCard/PricingCard';
import DaiyuiCard from '../daiyuicard/DaiyuiCard';

const PricingOptions = ({pricingPromise}) => {
    const pricingData = use(pricingPromise);
    console.log(pricingData);
    // console.log(pricingData);
    return (
        <div className='lg:max-w-6/8 mx-auto  mt-9'>
            <h2 className='text-5xl font-semibold text-center'>Get Our MemberShip</h2>
            <div className='grid md:grid-cols-3 gap-6 mt-12'>
                {/* {
                    pricingData.map(pricing => <PricingCard 
                        pricing={pricing} 
                        key={pricing.id}></PricingCard>)
                }  */}

                {/* {
                    pricingData.map(pricing => <DaiyuiCard 
                    pricing={pricing} key={pricing.id}>

                    </DaiyuiCard>)
                } */}
            </div>
        </div>
    );
};

export default PricingOptions;