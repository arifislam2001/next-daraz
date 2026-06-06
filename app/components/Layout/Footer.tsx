"use client"
import React from 'react'
import Link from 'next/link'
import { RiCustomerServiceFill } from 'react-icons/ri'

const Footer = () => {
  const Links = [
    { label: "About us", href: "/about" },
    { label: "Contact us", href: "/contact" },
    { label: "Products", href: "/products" },
    { label: "Login", href: "/login" },
    { label: "Sign Up", href: "/signup" },
  ]

  const Customer = [
    { label: "My Account", href: "/account" },
    { label: "Orders", href: "/orders" },
    { label: "Terms", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Shipping Information", href: "/shipping" },
  ]

  return (
    <footer>
      {/* Top orange bar */}
      <div className='bg-[#f85606] py-4'>
        <div className="container flex flex-wrap items-center justify-between gap-4">
          <div className='flex items-center gap-3'>
            <RiCustomerServiceFill className='text-white text-2xl' />
            <div>
              <p className='text-white/80 text-xs'>Customer Service</p>
              <p className='text-white font-medium text-base'>099 456 789</p>
            </div>
          </div>
          <div className='flex flex-wrap gap-4'>
            {["Free Shipping", "Easy Returns", "Secure Payment", "24/7 Support"].map((item) => (
              <span key={item} className='text-white/90 text-xs flex items-center gap-1.5'>
                <span className='w-1.5 h-1.5 bg-white rounded-full'></span>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className='bg-[#f5f5f5] border-t border-gray-200 py-8'>
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {/* Logo & about */}
            <div className='space-y-4'>
              <Link href="/">
                <img src="/nirvoya.png" alt="" className='h-8' />
              </Link>
              <p className='text-xs text-gray-500 leading-relaxed'>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <div className='flex gap-3 items-center'>
                <Link href="#"><img src="/facebook.png" alt="" className='w-8 hover:scale-110 transition' /></Link>
                <Link href="#"><img src="/twitter.png" alt="" className='w-8 hover:scale-110 transition' /></Link>
                <Link href="#"><img src="/linkedin.png" alt="" className='w-8 hover:scale-110 transition' /></Link>
                <Link href="#"><img src="/instagram.png" alt="" className='w-8 hover:scale-110 transition' /></Link>
              </div>
            </div>

            {/* Quick Links */}
            <div className='space-y-4'>
              <h2 className='text-sm font-medium text-gray-800 border-b border-gray-200 pb-2'>
                Quick Links
              </h2>
              <ul className='space-y-2'>
                {Links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className='text-xs text-gray-500 hover:text-[#f85606] transition-colors'
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Area */}
            <div className='space-y-4'>
              <h2 className='text-sm font-medium text-gray-800 border-b border-gray-200 pb-2'>
                Customer Area
              </h2>
              <ul className='space-y-2'>
                {Customer.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className='text-xs text-gray-500 hover:text-[#f85606] transition-colors'
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className='space-y-4'>
              <h2 className='text-sm font-medium text-gray-800 border-b border-gray-200 pb-2'>
                Contact
              </h2>
              <p className='text-xs text-gray-500 leading-relaxed'>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
              <div className='bg-white border border-gray-200 rounded-lg p-3 flex gap-3 items-center'>
                <RiCustomerServiceFill className='text-3xl text-[#f85606] flex-shrink-0' />
                <div>
                  <p className='text-xs text-gray-500'>Have any question?</p>
                  <p className='text-base text-[#f85606] font-medium'>099 456 789</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className='bg-[#f85606] py-3'>
        <div className="container flex flex-wrap items-center justify-between gap-2">
          <p className='text-white/80 text-xs'>
            © 2025 Nirvoya. All rights reserved.
          </p>
          <div className='flex gap-4'>
            <Link href="/terms" className='text-white/80 text-xs hover:text-white transition-colors'>Terms</Link>
            <Link href="/privacy" className='text-white/80 text-xs hover:text-white transition-colors'>Privacy</Link>
          </div>
        </div>
      </div>

    </footer>
  )
}

export default Footer