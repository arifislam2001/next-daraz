"use client"
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { FiTrash2 } from 'react-icons/fi'
import { BiCart } from 'react-icons/bi'

const Carts = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('cartProducts')) || [];
    setItems(data);
  }, []);

  const updateStorage = (updated) => {
    setItems(updated);
    localStorage.setItem('cartProducts', JSON.stringify(updated));
    window.dispatchEvent(new StorageEvent('storage', { key: 'cartProducts' }));
  };

  const handleRemove = (id) => {
    const ok = window.confirm('Remove this item?');
    if (!ok) return;
    updateStorage(items.filter(item => item.id !== id));
  };

  const handleIncrease = (id) => {
    updateStorage(items.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const handleDecrease = (id) => {
    updateStorage(items.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ));
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 10;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <main className='bg-[#f5f5f5] min-h-screen py-10'>
        <div className="container flex flex-col items-center justify-center py-20 text-center">
          <div className='bg-white rounded-lg border border-gray-200 p-12 max-w-sm w-full'>
            <BiCart className='text-6xl text-gray-200 mx-auto mb-4' />
            <h2 className="text-lg font-medium text-gray-700 mb-2">Your cart is empty!</h2>
            <p className="text-sm text-gray-400 mb-6">Looks like you haven't added anything yet.</p>
            <Link
              href="/shop"
              className="bg-[#f85606] text-white px-6 py-2.5 rounded text-sm font-medium hover:bg-[#e04d05] transition inline-block"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className='bg-[#f5f5f5] min-h-screen py-4'>
      <div className="container">

        {/* Breadcrumb */}
        <div className='flex items-center gap-2 mb-4 text-xs text-gray-400'>
          <Link href="/" className='hover:text-[#f85606]'>Home</Link>
          <span>/</span>
          <span className='text-gray-600'>My Cart</span>
        </div>

        {/* Title */}
        <div className='flex items-center gap-3 mb-4'>
          <div className='w-1 h-5 bg-[#f85606] rounded-full'></div>
          <h2 className="text-base font-medium text-gray-800">My Cart ({items.length} items)</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-3">
            {items.map(item => (
              <div key={item.id} className="flex gap-4 bg-white rounded-lg border border-gray-200 p-4">
                
                {/* Image */}
                <div className='w-24 h-24 bg-gray-50 rounded-lg flex-shrink-0 overflow-hidden border border-gray-100'>
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-contain p-1"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-gray-700 line-clamp-2">{item.title}</h3>
                  <p className='text-xs text-gray-400 mt-1'>Size: M</p>

                  {/* Quantity */}
                  <div className="flex items-center gap-2 mt-3">
                    <button
                      onClick={() => handleDecrease(item.id)}
                      className="w-7 h-7 rounded border border-gray-200 flex items-center justify-center text-gray-600 hover:border-[#f85606] hover:text-[#f85606] transition text-sm"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm font-medium text-gray-700">{item.quantity}</span>
                    <button
                      onClick={() => handleIncrease(item.id)}
                      className="w-7 h-7 rounded border border-gray-200 flex items-center justify-center text-gray-600 hover:border-[#f85606] hover:text-[#f85606] transition text-sm"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Price & Delete */}
                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="text-gray-300 hover:text-red-400 transition"
                  >
                    <FiTrash2 className="text-lg" />
                  </button>
                  <div className='text-right'>
                    <p className="text-sm font-medium text-[#f85606]">
                      ৳{Math.round(item.price * item.quantity * 110)}
                    </p>
                    <p className='text-xs text-gray-400'>
                      ৳{Math.round(item.price * 110)} each
                    </p>
                  </div>
                </div>

              </div>
            ))}

            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-[#f85606] text-sm hover:underline mt-1"
            >
              ← Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-gray-200 p-4 sticky top-4">

              <div className='flex items-center gap-2 mb-4'>
                <div className='w-1 h-4 bg-[#f85606] rounded-full'></div>
                <h3 className="text-sm font-medium text-gray-800">Order Summary</h3>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal ({items.length} items)</span>
                  <span className="text-gray-700">৳{Math.round(subtotal * 110)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Shipping</span>
                  <span className="text-gray-700">৳{Math.round(shipping * 110)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Discount</span>
                  <span className="text-green-500">-৳0</span>
                </div>
              </div>

              <div className="border-t border-gray-100 mt-3 pt-3 flex justify-between">
                <span className='text-sm font-medium text-gray-700'>Total</span>
                <span className="text-base font-medium text-[#f85606]">
                  ৳{Math.round(total * 110)}
                </span>
              </div>

              {/* Coupon */}
              <div className="mt-4 flex gap-2">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  className="flex-1 border border-gray-200 rounded px-3 py-2 text-xs outline-none focus:border-[#f85606]"
                />
                <button className="bg-[#f85606] text-white px-3 py-2 rounded text-xs font-medium hover:bg-[#e04d05] transition">
                  Apply
                </button>
              </div>

              <button className="w-full mt-3 bg-[#f85606] hover:bg-[#e04d05] text-white py-2.5 rounded text-sm font-medium transition">
                Proceed to Checkout
              </button>

              <Link
                href="/shop"
                className='w-full mt-2 border border-gray-200 text-gray-600 py-2.5 rounded text-sm text-center block hover:border-[#f85606] hover:text-[#f85606] transition'
              >
                Continue Shopping
              </Link>

            </div>
          </div>

        </div>
      </div>
    </main>
  );
}

export default Carts;