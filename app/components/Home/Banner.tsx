"use client"
import React from 'react'
import Link from 'next/link';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";

const slides = [
  { id: 1, image: "/hero_banner.png" },
  { id: 2, image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&h=500&fit=crop" },
  { id: 3, image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=900&h=500&fit=crop" },
  { id: 4, image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&h=500&fit=crop" },
  { id: 5, image: "/kids_fashion.jpg" },
];

const Banner = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    appendDots: dots => (
      <div>
        <ul className='flex gap-2 absolute bottom-3 left-1/2 -translate-x-1/2'>
          {dots}
        </ul>
      </div>
    ),
    customPaging: i => (
      <button className='w-2 h-2 bg-white rounded-full opacity-60 hover:opacity-100 transition-opacity'></button>
    ),
  };

  return (
    <section className='bg-[#f5f5f5]'>
      <div className="container py-4 flex gap-3">

        {/* Main Slider */}
        <div className='w-[66%] rounded-lg overflow-hidden border border-gray-200'>
          <Slider {...settings}>
            {slides.map((slide) => (
              <div key={slide.id}>
                <img
                  src={slide.image}
                  alt={`Banner ${slide.id}`}
                  className='w-full object-cover'
                />
              </div>
            ))}
          </Slider>
        </div>

        {/* Side Images */}
        <div className='w-[34%] flex flex-col gap-3'>
          <Link
            href="/womens-fashion"
            className='block rounded-lg overflow-hidden border border-gray-200 hover:border-[#f8560655] transition-colors'
          >
            <img
              src="/fruits.png"
              alt=""
              className='w-full hover:scale-105 transition-transform duration-300'
            />
          </Link>
          <Link
            href="/electronics"
            className='block rounded-lg overflow-hidden border border-gray-200 hover:border-[#f8560655] transition-colors'
          >
            <img
              src="/Beauty.png"
              alt=""
              className='w-full hover:scale-105 transition-transform duration-300'
            />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Banner