import React from 'react';

const Why_Choose_Us = () => {
    return (
        <div className='mx-4 space-y-8 my-12'>
            <h1 className="text-xl lg:text-4xl font-bold text-primary">Why Choose Us?</h1>
            <p className="w-1/2">Whether you're here for leisure or business, we ensure personalized service, modern amenities, and seamless experiences that feel like home.</p>
            <div className="flex gap-x-8">
               <img src="/images/whychoose.png" alt=""/>
               <div>
                <ul className="list-disc space-y-24 px-12">
                    <li className="">
                        <h1 className="text-2xl ">Effortless Convenience</h1>
                        <p className="">One-click services for housekeeping, room service, and amenities.</p>
                    </li>
                    <li className="">
                        <h1 className="text-2xl">Comfort & Care</h1>
                        <p className="">Cozy accommodations designed for relaxation and productivity.</p>
                    </li>
                    <li className="">
                        <h1 className="text-2xl">Tailored Experiences</h1>
                        <p className="">Complimentary activities and personalized services to enhance your stay.</p>
                    </li>
                </ul>
               </div>
            </div>
        </div>
    );
};

export default Why_Choose_Us;