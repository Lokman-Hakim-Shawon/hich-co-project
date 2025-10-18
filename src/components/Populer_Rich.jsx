import React from 'react';
import Button from './custom-hook/Button';
import Card from './custom-hook/Card';

const Populer_Rich = () => {
    const cardData=[
        {id:'1',image:'/images/banner-2.jpg',title:'Nature’s Nook Villa',address:'Met Chandrachi ,Near Harihar Fort Nasik , Igatpuri',price:'12000',desc:"Escape to our stunning 4 BHK luxury villa in Gold Valley, Lonavala, surrounded by nature's beauty and offering breathtaking"},
        {id:'2',image:'/images/banner-2.jpg',title:'Nature’s Nook Villa',address:'Met Chandrachi ,Near Harihar Fort Nasik , Igatpuri',price:'12000',desc:"Escape to our stunning 4 BHK luxury villa in Gold Valley, Lonavala, surrounded by nature's beauty and offering breathtaking"},
        {id:'3',image:'/images/banner-2.jpg',title:'Nature’s Nook Villa',address:'Met Chandrachi ,Near Harihar Fort Nasik , Igatpuri',price:'12000',desc:"Escape to our stunning 4 BHK luxury villa in Gold Valley, Lonavala, surrounded by nature's beauty and offering breathtaking"},
        {id:'4',image:'/images/banner-2.jpg',title:'Nature’s Nook Villa',address:'Met Chandrachi ,Near Harihar Fort Nasik , Igatpuri',price:'12000',desc:"Escape to our stunning 4 BHK luxury villa in Gold Valley, Lonavala, surrounded by nature's beauty and offering breathtaking"},
    ]
    return (
        <div className='mx-4 '>
            <h1 className="text-3xl font-bold lg:mt-16 text-primary py-4">Popular Hich Stays</h1>
            <div className='grid grid-cols-1 lg:grid-cols-4 gap-4 h-full'>
                {/* card-1 */}
            {
                cardData.map((data,inx)=><Card data={data} key={inx}/>)
            }
                
            </div>
            <div className='mx-auto py-4 flex justify-center'>
            <Button data={'View All Stays'}/>
            </div>
        </div>
    );
};

export default Populer_Rich;