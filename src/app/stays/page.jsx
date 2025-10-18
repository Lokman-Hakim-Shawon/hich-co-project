import Populer_Rich from '@/components/Populer_Rich';
import React from 'react';

const page = () => {
    const cardData=[
        {id:'1',image:'/images/banner-2.jpg',title:'Nature’s Nook Villa',address:'Met Chandrachi ,Near Harihar Fort Nasik , Igatpuri',price:'12000',desc:"Escape to our stunning 4 BHK luxury villa in Gold Valley, Lonavala, surrounded by nature's beauty and offering breathtaking"},
        {id:'2',image:'/images/banner-2.jpg',title:'Nature’s Nook Villa',address:'Met Chandrachi ,Near Harihar Fort Nasik , Igatpuri',price:'12000',desc:"Escape to our stunning 4 BHK luxury villa in Gold Valley, Lonavala, surrounded by nature's beauty and offering breathtaking"},
        {id:'3',image:'/images/banner-2.jpg',title:'Nature’s Nook Villa',address:'Met Chandrachi ,Near Harihar Fort Nasik , Igatpuri',price:'12000',desc:"Escape to our stunning 4 BHK luxury villa in Gold Valley, Lonavala, surrounded by nature's beauty and offering breathtaking"},
        {id:'4',image:'/images/banner-2.jpg',title:'Nature’s Nook Villa',address:'Met Chandrachi ,Near Harihar Fort Nasik , Igatpuri',price:'12000',desc:"Escape to our stunning 4 BHK luxury villa in Gold Valley, Lonavala, surrounded by nature's beauty and offering breathtaking"},
    ]
    return (
        <div>
           <Populer_Rich data={cardData} />
        </div>
    );
};

export default page;