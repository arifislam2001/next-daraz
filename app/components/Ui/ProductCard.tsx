"use client"
import React from 'react'
import { MdOutlineStar } from 'react-icons/md'
import { BiCart } from 'react-icons/bi'
import Link from 'next/link'

const ProductCard = ({ data }) => {
  return (
    <Link
      href={`/shop/${data.id}`}
      className='flex flex-col bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md hover:border-[#f8560633] transition-all duration-200 group'
    >
      {/* Image */}
      <div className='relative bg-gray-50 overflow-hidden'>
        <img
          src={data?.thumbnail}
          alt={data?.title}
          className='w-full h-44 object-contain p-3 group-hover:scale-105 transition-transform duration-300'
        />

        {/* Discount badge */}
        {data?.discountPercentage && (
          <span className='absolute top-2 left-2 bg-[#f85606] text-white text-[10px] font-medium px-2 py-0.5 rounded'>
            -{Math.round(data.discountPercentage)}% OFF
          </span>
        )}

        {/* Cart button — hover এ দেখায় */}
        <button
          onClick={(e) => {
            e.preventDefault();
            const cart = JSON.parse(localStorage.getItem('cartProducts') || '[]');
            cart.push(data);
            localStorage.setItem('cartProducts', JSON.stringify(cart));
            window.dispatchEvent(new Event('storage'));
          }}
          className='absolute bottom-2 right-2 bg-[#f85606] text-white w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-[#e04d05]'
        >
          <BiCart className='text-base' />
        </button>
      </div>

      {/* Info */}
      <div className='p-3 flex flex-col gap-1.5'>

        {/* Title */}
        <h4 className='text-sm text-gray-700 line-clamp-2 leading-snug'>
          {data?.title}
        </h4>

        {/* Stars */}
        <div className='flex items-center gap-0.5'>
          {[...Array(5)].map((_, i) => (
            <MdOutlineStar
              key={i}
              className={`text-base ${i < Math.round(data?.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
            />
          ))}
          <span className='text-xs text-gray-400 ml-1'>({data?.rating})</span>
        </div>

        {/* Price */}
        <div className='flex items-center justify-between mt-1'>
          <div>
            <p className='text-[#f85606] font-medium text-base'>
              ৳{Math.round(data?.price * 110)}
            </p>
            {data?.discountPercentage && (
              <p className='text-gray-400 text-xs line-through'>
                ৳{Math.round(data?.price * 110 * (1 + data.discountPercentage / 100))}
              </p>
            )}
          </div>

          {/* Sold count */}
          <span className='text-xs text-gray-400'>
            {Math.floor(Math.random() * 900 + 100)} sold
          </span>
        </div>

      </div>
    </Link>
  )
}

export default ProductCard