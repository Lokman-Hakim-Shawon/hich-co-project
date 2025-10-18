import Link from 'next/link';
import React from 'react';

const Card = ({data}) => {
    
    return (
        <Link href={`/stays/${data.id}`}>
                <div href='/stays' className=" border-2 cursor-pointer">
                <div>
                    <img src={data.image} alt="" className='h-[180px]'/>
                </div>
                <div className='h-full p-4'>
                    <h3 className='text-lg font-semibold'>{data.title}</h3>
                    <div>
                        <p className="">{data.address}</p>
                        <p className="">Starting form ₹ {data.price}</p> 
                        <p className=" pt-4 text-sm text-slate-500">{data.desc}...</p>
                    </div>
                </div>
            </div>
                </Link>
    );
};

export default Card;