import React from 'react';

const Celebrate_With_Hich = () => {
    return (
            <div className='mx-4 my-8'>
                <h1 className="text-xl lg:text-4xl font-bold text-primary lg:text-center">Celebrate with Hich</h1>
                 
                 <div className='flex flex-col lg:flex-row lg:justify-between gap-8 w-full py-8'>
                    <div style={{backgroundImage:'url("https://hich.co/assets/celebrate2-CAk2vUqW.jpg")'}} className='w-[300px] h-[300px] rounded-xl bg-center bg-cover bg-black bg-opacity-20'>
                        <h2 className="h-full w-full font-bold text-2xl grid justify-center items-center hover:bg-black hover:bg-opacity-30 text-black opacity-0 hover:text-white hover:opacity-100"><span className="">Events & Ceremonies</span></h2>
                    </div>

                    <div style={{backgroundImage:'url("https://hich.co/assets/celebrate1-S7bVwbuF.jpg")'}} className='w-[300px] h-[300px] rounded-xl bg-center bg-cover bg-black bg-opacity-20'>
                        <h2 className="h-full w-full font-bold text-2xl grid justify-center items-center hover:bg-black hover:bg-opacity-30 text-black opacity-0 hover:text-white hover:opacity-100"><span className="">Birthdays & Celebrations</span></h2>
                    </div>

                    <div style={{backgroundImage:'url("https://hich.co/assets/celebrate3-B-Dm0Zpj.jpg")'}} className='w-[300px] h-[300px] rounded-xl bg-center bg-cover bg-black bg-opacity-20'>
                        <h2 className="h-full w-full font-bold text-2xl grid justify-center items-center hover:bg-black hover:bg-opacity-30 text-black opacity-0 hover:text-white hover:opacity-100"><span className="">Corporate Meeting</span></h2>
                    </div>

                    <div style={{backgroundImage:'url("https://hich.co/assets/celebrate2-CAk2vUqW.jpg")'}} className='w-[300px] h-[300px] rounded-xl bg-center bg-cover bg-black bg-opacity-20'>
                        <h2 className="h-full w-full font-bold text-2xl grid justify-center items-center hover:bg-black hover:bg-opacity-30 text-black opacity-0 hover:text-white hover:opacity-100"><span className="">Events & Ceremonies</span></h2>
                    </div>
                     
                 </div>
            </div>
    );
};

export default Celebrate_With_Hich;