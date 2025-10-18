import React from 'react';
import Link from 'next/link';

const Navbar = () => {
    return (
        <nav className='grid grid-cols-1 lg:grid-cols-2 w-full border-2'>
            <div className='mx-auto lg:w-full'>
                <img src="/images/rich-logo.png" alt=""/>
            </div>
            <div className='lg:grid-span-3'>
                <ul className="flex justify-around items-center h-full text-xs py-2 lg:py-0 lg:text-lg font-semibold lg:gap-4">
                    <li className="hover:text-primary"><Link href='/stays'>Stays</Link></li>
                    <li className="">+91 97693 89956</li>
                    <li className="hover:text-primary">List your villa</li>
                    <li className="hover:text-primary">Login/Register</li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;