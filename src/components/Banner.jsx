'use client'
import React, { Component } from 'react';
import ReactDOM from 'react-dom';
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';

const Banner = () => {
    return (
        <Carousel infiniteLoop={true} autoPlay={true} interval={2000} showThumbs={false} className='max-h-full lg:max-h-[70vh]'>
        <div>
            <img src={'../../images/banner1.jpg'} className='max-h-[80vh] lg:max-h-[70vh] bg-cover'/>
        </div>
        <div>
            <img src={'../../images/banner-2.jpg'} className='max-h-[80vh] lg:max-h-[70vh] bg-cover' />
        </div>
        <div>
            <img src={'../../images/banner3.jpg'} className='max-h-[80vh] lg:max-h-[70vh] bg-cover'/>
        </div>
    </Carousel>
    );
};

export default Banner;