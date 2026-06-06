"use client"
import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Link from 'next/link';
import { IoStar } from 'react-icons/io5';
import { FaCheck, FaCheckCircle } from 'react-icons/fa';
import { IoMdHeart } from 'react-icons/io';
import { BiCart } from 'react-icons/bi';
import { useGetProductDetailsQuery } from '@/app/Services/api';
import { NextArrow, PrevArrow } from './Arrow';

const ProductDeatils = ({ id, initialData }) => {
  const { data = initialData } = useGetProductDetailsQuery(id);

  const [selectedSize, setSelectedSize] = useState("S")
  const [isLoved, setIsLoved] = useState(false)
  const [added, setAdded] = useState(false)
  const [nav1, setNav1] = useState(null);
  const [nav2, setNav2] = useState(null);
  let sliderRef1 = useRef(null);
  let sliderRef2 = useRef(null);

  useEffect(() => {
    setNav1(sliderRef1.current);
    setNav2(sliderRef2.current);
  }, []);

  const settingsLarge = {
    dots: false,
    slidesToShow: 1,
    arrows: false,
    asNavFor: nav2,
  };

  const settingsSmall = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    vertical: true,
    verticalSwiping: true,
    focusOnSelect: true,
    asNavFor: nav1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />
  };

  const features = [
    "Direct Full Array",
    "Quantum Dot Technology",
    "Ambient Mode",
    "One Remote Control"
  ]

  const sizes = ["S", "M", "L", "X", "XL", "XXL"]

  const handleAddToCart = () => {
    try {
      const existing = JSON.parse(localStorage.getItem('cartProducts')) || [];
      const found = existing.find(p => p.id === data?.id);
      if (found) { setAdded(true); return; }
      const updated = [...existing, {
        id: data?.id,
        title: data?.title,
        price: data?.price,
        thumbnail: data?.thumbnail,
        quantity: 1,
      }];
      localStorage.setItem('cartProducts', JSON.stringify(updated));
      window.dispatchEvent(new StorageEvent('storage', { key: 'cartProducts' }));
      setAdded(true);
    } catch (err) {
      console.log('cart error:', err);
    }
  };

  if (!data) return (
    <div className='bg-[#f5f5f5] min-h-screen flex items-center justify-center'>
      <div className='animate-pulse text-gray-400 text-sm'>Loading...</div>
    </div>
  )

  return (
    <main className='bg-[#f5f5f5] min-h-screen py-4'>
      <div className="container">

        {/* Breadcrumb */}
        <div className='flex items-center gap-2 mb-4 text-xs text-gray-400'>
          <Link href="/" className='hover:text-[#f85606]'>Home</Link>
          <span>/</span>
          <Link href="/shop" className='hover:text-[#f85606]'>Shop</Link>
          <span>/</span>
          <span className='text-gray-600 truncate max-w-[200px]'>{data?.title}</span>
        </div>

        {/* Main card */}
        <div className='bg-white rounded-lg border border-gray-200 p-4 md:p-6'>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14">

            {/* Images */}
            <div className='grid grid-cols-4 gap-3'>
              {/* Thumbnails */}
              <div className='col-span-1'>
                <Slider ref={sliderRef2} {...settingsSmall}>
                  {data?.images?.map((item, i) => (
                    <div key={i} className='pr-1 pb-2'>
                      <img
                        src={item}
                        alt=""
                        className='w-full rounded border border-gray-200 cursor-pointer hover:border-[#f85606] transition-colors'
                      />
                    </div>
                  ))}
                </Slider>
              </div>

              {/* Main image */}
              <div className='col-span-3 bg-gray-50 rounded-lg overflow-hidden'>
                <Slider ref={sliderRef1} {...settingsLarge}>
                  {data?.images?.map((item, i) => (
                    <div key={i}>
                      <img src={item} alt="" className='w-full object-contain p-4' />
                    </div>
                  ))}
                </Slider>
              </div>
            </div>

            {/* Details */}
            <div>

              {/* Title */}
              <h1 className='text-gray-800 font-medium text-lg md:text-xl leading-snug'>
                {data?.title}
              </h1>

              {/* Rating row */}
              <div className='flex flex-wrap items-center gap-2 mt-3 pb-4 border-b border-gray-100'>
                <div className='flex items-center gap-0.5'>
                  {[...Array(5)].map((_, i) => (
                    <IoStar key={i} className={`text-sm ${i < Math.round(data?.rating) ? 'text-yellow-400' : 'text-gray-200'}`} />
                  ))}
                </div>
                <span className='text-xs text-gray-400'>({data?.rating})</span>
                <span className='text-gray-200'>|</span>
                <div className='flex items-center gap-1'>
                  <FaCheck className='text-green-500 text-xs' />
                  <span className='text-xs text-gray-500'>4,320 Sold</span>
                </div>
                <button
                  onClick={() => setIsLoved(prev => !prev)}
                  className='ml-auto flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#f85606] transition-colors'
                >
                  <IoMdHeart className={`text-lg ${isLoved ? 'text-[#f85606]' : 'text-gray-300'}`} />
                  Wishlist
                </button>
              </div>

              {/* Price */}
              <div className='py-4 border-b border-gray-100'>
                <div className='flex items-center gap-3'>
                  <p className='text-2xl md:text-3xl font-medium text-[#f85606]'>
                    ৳{Math.round(data?.price * 110)}
                  </p>
                  <p className='line-through text-sm text-gray-400'>
                    ৳{Math.round(data?.price * 110 * (1 + (data?.discountPercentage || 0) / 100))}
                  </p>
                  {data?.discountPercentage && (
                    <span className='bg-[#f85606] text-white text-xs px-2 py-0.5 rounded'>
                      -{Math.round(data.discountPercentage)}%
                    </span>
                  )}
                </div>
                <p className='text-xs text-green-600 mt-1.5 flex items-center gap-1'>
                  <FaCheckCircle className='text-green-500' />
                  {data?.stock} items in stock
                </p>
              </div>

              {/* Description */}
              <p className='text-xs text-gray-500 leading-relaxed py-4 border-b border-gray-100'>
                {data?.description}
              </p>

              {/* SKU */}
              <div className='py-3 border-b border-gray-100'>
                <p className='text-xs text-gray-400'>
                  SKU: <span className='text-gray-600'>{data?.sku}</span>
                </p>
              </div>

              {/* Features */}
              <div className='py-4 border-b border-gray-100'>
                <ul className='space-y-2'>
                  {features.map((item) => (
                    <li key={item} className='flex items-center gap-2 text-xs text-gray-600'>
                      <span className='w-1.5 h-1.5 bg-[#f85606] rounded-full flex-shrink-0'></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Size */}
              <div className='py-4 border-b border-gray-100'>
                <p className='text-xs text-gray-500 mb-3'>Size</p>
                <div className='flex flex-wrap gap-2'>
                  {sizes.map((item) => (
                    <label
                      key={item}
                      htmlFor={item}
                      className={`px-3 py-1.5 border rounded text-xs cursor-pointer transition-all ${
                        selectedSize === item
                          ? 'bg-[#f85606] text-white border-[#f85606]'
                          : 'border-gray-200 text-gray-600 hover:border-[#f85606] hover:text-[#f85606]'
                      }`}
                    >
                      {item}
                      <input
                        onChange={(e) => setSelectedSize(e.target.value)}
                        value={item}
                        type="radio"
                        name='size'
                        id={item}
                        hidden
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className='pt-4 flex flex-wrap gap-3'>
                <button
                  onClick={handleAddToCart}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded text-sm font-medium transition-colors ${
                    added
                      ? 'bg-green-500 text-white'
                      : 'bg-[#f85606] hover:bg-[#e04d05] text-white'
                  }`}
                >
                  <BiCart className='text-lg' />
                  {added ? 'Added to Cart!' : 'Add to Cart'}
                </button>
                <Link
                  href="/shop"
                  className='flex items-center gap-2 px-6 py-2.5 rounded text-sm font-medium border-2 border-[#f85606] text-[#f85606] hover:bg-[#fff0eb] transition-colors'
                >
                  Buy Now
                </Link>
              </div>

            </div>
          </div>
        </div>

      </div>
    </main>
  )
}

export default ProductDeatils