import React from 'react';
import Button from './custom-hook/Button';

const Weekdays_Section = () => {
    return (
        <div className='flex flex-col lg:flex-row justify-between lg:py-8 p-4 border-2 mx-4 lg:my-16 rounded-2xl'>
            <div className='space-y-4 flex-1'>
                <h1 className="text-xl lg:text-4xl font-bold text-primary">Villas for ₹1 on Weekdays!</h1>
                <p className="">Just pay for meals – the villa’s practically on us from Monday -Thursday!</p>
                <Button data={"Save on Stays"}/>
            </div>
            <div className='flex-1 flex justify-center lg:justify-end'>
                <img src="/images/weekdays1.png" alt="" className='w-[250px] lg:w-[300px]'/>
            </div>
        </div>
    );
};

export default Weekdays_Section;