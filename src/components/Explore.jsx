import React from 'react';
import Button from './custom-hook/Button';

const Explore = () => {
    return (
        <div style={{backgroundImage:'url("https://hich.co/assets/banner2-VCKPzdiY.png")'}} className='mx-4'>
            <div className='w-1/2 p-12 space-y-4'>
            <h1 className="text-xl lg:text-5xl font-bold text-white">More Than a Stay, It's an Experience</h1>
            <p className="text-white">Enjoy personalized services, local flavors, and activities designed to enrich your journey.</p>
            <Button data={'Explore Stays'}/>
            </div>
        </div>
    );
};

export default Explore;