import React from 'react';
import Button from './custom-hook/Button';

const Chack_in_out = () => {
    return (
        <div className='flex flex-col lg:flex-row items-center justify-around w-[70%] border-2 lg:py-12 shadow-xl  absolute -mt-28 lg:-mt-16 z-10 bg-white rounded-xl py-4'>
            <div className="">
                <h1 className=" font-semibold">Destination</h1>
                <input
                    type="text"
                    id="id"
                    list='browsers'
                    placeholder='lanavala'
                    className="w-[200px] border border-slate-400 rounded-lg py-1 lg:py-2 px-5 outline-none	bg-transparent placeholder-black"
                />
                 <datalist id="browsers">
                        <option value="Lanavala"/>
                        <option value="Karjat"/>
                        <option value="Alibug"/>
                        <option value="Palghar"/>
                        <option value="Goa"/>
                        <option value="Panvel"/>
                        <option value="Khopoli"/>
                        <option value="Matheran"/>
                 </datalist>
            </div>
            <div>
            <h3 className=" font-semibold">check-in</h3>
            <input
                    type="date"
                    id="id"
                    name="name"
                    className="w-[200px] border border-slate-400 rounded-lg py-1 lg:py-2 px-5 outline-none	bg-transparent"
                />
            </div>
            <div>
                <h3 className=" font-semibold">check-out</h3>
            <input
                    type="date"
                    id="id"
                    name="name"
                    placeholder="placeholder"
                    className="w-[200px] border border-slate-400 rounded-lg  py-1 lg:py-2 px-5 outline-none	bg-transparent"
                />
            </div>
            <Button data={'Search'}/>
        </div>
    );
};

export default Chack_in_out;