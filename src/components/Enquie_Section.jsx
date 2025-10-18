import React from 'react';
import Button from './custom-hook/Button';

const Enquie_Section = () => {
    return (
        <div className='flex flex-row-reverse justify-between mx-4 bg-secondary rounded-xl my-4'>
            <div className='flex-1 flex justify-end'>
                <img src="/images/inquie.png" alt="" className='bg-cover border-r rounded-xl'/>
            </div>
            <div className='lg:p-12 flex-1 lg:space-y-4 px-4'>
                <h3 className="text-sm lg:text-2xl font-semibold text-primary">List your home amongst India’s finest luxury villas.and become part of our prestigious homeowner community...</h3>
                <ul className=" text-xs lg:text-lg list-disc lg:space-y-3 px-1">
                    <li className="">Trusted by 300+ HNIs, Industrialists, & Celebrities</li>
                    <li className="">fTrusted by 300+ HNIs, Industrialists, & Celebrities afdasdfa af a</li>
                    <li className="">Enhance the warmth and beauty of your Villa</li>
                    <li className="">Peace of mind with an end-to-end hospitality operation</li>
                </ul>
                <Button data={'Enquire Now'} />
            </div>
        </div>
    );
};

export default Enquie_Section;