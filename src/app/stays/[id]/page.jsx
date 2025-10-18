import React from 'react';
const cardData=[
    {id:'1',image:'/images/banner-2.jpg',title:'Nature’s Nook Villa',address:'Met Chandrachi ,Near Harihar Fort Nasik , Igatpuri',price:'12000',desc:"Escape to our stunning 4 BHK luxury villa in Gold Valley, Lonavala, surrounded by nature's beauty and offering breathtaking"},
    {id:'2',image:'/images/banner-2.jpg',title:'Nature’s Nook Villa',address:'Met Chandrachi ,Near Harihar Fort Nasik , Igatpuri',price:'12000',desc:"Escape to our stunning 4 BHK luxury villa in Gold Valley, Lonavala, surrounded by nature's beauty and offering breathtaking"},
    {id:'3',image:'/images/banner-2.jpg',title:'Nature’s Nook Villa',address:'Met Chandrachi ,Near Harihar Fort Nasik , Igatpuri',price:'12000',desc:"Escape to our stunning 4 BHK luxury villa in Gold Valley, Lonavala, surrounded by nature's beauty and offering breathtaking"},
    {id:'4',image:'/images/banner-2.jpg',title:'Nature’s Nook Villa',address:'Met Chandrachi ,Near Harihar Fort Nasik , Igatpuri',price:'12000',desc:"Escape to our stunning 4 BHK luxury villa in Gold Valley, Lonavala, surrounded by nature's beauty and offering breathtaking"},
]
const page = ({params}) => {
    const {id} =params
    const card=cardData.find(item=>item.id===id)
    console.log(card)
    return (
        <div className='space-y-4 my-12'>
            <h1 className="text-4xl font-bold text-primary">{card.title} </h1>
            <p className="">{card.desc}</p>
            <div className="">
                <img src={card.image} alt=""/>
            </div>
            <h1 className="text-xl font-bold">price: {card.price}</h1>
        </div>
    );
};

export default page;