"use client"

import React, { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useGetCategoryListQuery, useGetProductsQuery } from '../Services/api'
import { Pagination } from '../components/Ui/Pagination'
import ProductCard from '../components/Ui/ProductCard'
import { FiFilter, FiX } from 'react-icons/fi'

const priceOptions = [
  { value: 'all', label: 'All prices' },
  { value: 'under50', label: 'Under $50' },
  { value: '50-100', label: '$50 – $100' },
  { value: '100-200', label: '$100 – $200' },
  { value: '200+', label: '$200+' },
  { value: '500+', label: '$500+' },
]

const sortoption = [
  { value: "10", label: "10" },
  { value: "30", label: "30" },
  { value: "50", label: "50" },
  { value: "80", label: "80" }
]

const Shop = () => {
  const searchParams = useSearchParams()
  const category = searchParams.get('category')

  const [limit, setLimit] = useState(30)
  const [pageNum, setPageNum] = useState(1)
  const [totalPage, setTotalPage] = useState(1)
  const [priceRange, setPriceRange] = useState('all')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const { data, isLoading, isFetching } = useGetProductsQuery({
    limit,
    skip: limit * (pageNum - 1),
    category,
  })
  const { data: categories } = useGetCategoryListQuery()

  useEffect(() => {
    if (data?.total) setTotalPage(Math.ceil(data?.total / limit))
  }, [data?.total, limit])

  const filteredProducts = useMemo(() => {
    const list = data?.products ?? []
    return list.filter((item) => {
      if (priceRange === 'all') return true
      if (priceRange === 'under50') return item.price < 50
      if (priceRange === '50-100') return item.price >= 50 && item.price <= 100
      if (priceRange === '100-200') return item.price >= 100 && item.price <= 200
      if (priceRange === '200+') return item.price > 200
      if (priceRange === '500+') return item.price > 500
      return true
    })
  }, [data?.products, priceRange])

  const SidebarContent = () => (
    <div className='space-y-5'>

      {/* Price filter */}
      <div>
        <div className='flex items-center gap-2 mb-3'>
          <div className='w-1 h-4 bg-[#f85606] rounded-full'></div>
          <h3 className='text-sm font-medium text-gray-800'>Price Range</h3>
        </div>
        <div className='space-y-1.5'>
          {priceOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setPriceRange(opt.value)}
              className={`w-full text-left px-3 py-2 rounded text-xs transition-colors ${
                priceRange === opt.value
                  ? 'bg-[#fff0eb] text-[#f85606] font-medium border border-[#f8560633]'
                  : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className='border-t border-gray-200'></div>

      {/* Categories */}
      <div>
        <div className='flex items-center gap-2 mb-3'>
          <div className='w-1 h-4 bg-[#f85606] rounded-full'></div>
          <h3 className='text-sm font-medium text-gray-800'>Categories</h3>
        </div>
        <div className='space-y-1'>
          {categories?.map((item) => (
            <Link
              href={`/shop?category=${item}`}
              key={item}
              onClick={() => setFiltersOpen(false)}
              className={`block px-3 py-2 rounded text-xs capitalize transition-colors ${
                category === item
                  ? 'bg-[#fff0eb] text-[#f85606] font-medium'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-[#f85606]'
              }`}
            >
              {item}
            </Link>
          ))}
        </div>
      </div>

    </div>
  )

  return (
    <main className='bg-[#f5f5f5] min-h-screen py-4'>
      <div className="container">

        {/* Breadcrumb */}
        <div className='flex items-center gap-2 mb-4 text-xs text-gray-400'>
          <Link href="/" className='hover:text-[#f85606]'>Home</Link>
          <span>/</span>
          <span className='text-gray-600 capitalize'>{category || 'All Products'}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

          {/* Mobile filter button */}
          <div className="lg:hidden col-span-1">
            <button
              onClick={() => setFiltersOpen(true)}
              className="flex items-center gap-2 bg-white border border-gray-200 rounded px-4 py-2.5 text-sm text-gray-600"
            >
              <FiFilter className='text-[#f85606]' />
              Filters
              {priceRange !== 'all' && (
                <span className='bg-[#f85606] text-white text-[10px] px-1.5 py-0.5 rounded-full'>1</span>
              )}
            </button>
          </div>

          {/* Mobile off-canvas */}
          {filtersOpen && (
            <div className='lg:hidden fixed inset-0 z-50'>
              <div
                className='absolute inset-0 bg-black/40'
                onClick={() => setFiltersOpen(false)}
              />
              <div className='absolute left-0 top-0 h-full w-[85%] max-w-[320px] bg-white shadow-xl'>
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                  <h3 className='text-sm font-medium text-gray-800'>Filters</h3>
                  <button onClick={() => setFiltersOpen(false)}>
                    <FiX className='text-gray-400 text-lg' />
                  </button>
                </div>
                <div className="px-4 py-4 overflow-y-auto h-[calc(100vh-52px)]">
                  <SidebarContent />
                </div>
              </div>
            </div>
          )}

          {/* Desktop sidebar */}
          <div className="col-span-1 lg:col-span-3 hidden lg:block">
            <div className='bg-white rounded-lg border border-gray-200 p-4 sticky top-4'>
              <SidebarContent />
            </div>
          </div>

          {/* Product grid */}
          <div className='col-span-1 lg:col-span-9'>

            {/* Top bar */}
            <div className='bg-white rounded-lg border border-gray-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3 mb-4'>
              <p className='text-xs text-gray-500'>
                Showing{' '}
                <span className='text-gray-800 font-medium'>
                  {data?.total ? limit * (pageNum - 1) + 1 : 0}–
                  {data?.total > limit * pageNum ? limit * pageNum : data?.total}
                </span>
                {' '}of{' '}
                <span className='text-gray-800 font-medium'>{data?.total}</span> products
              </p>
              <div className='flex items-center gap-2'>
                <span className='text-xs text-gray-500'>Show:</span>
                <select
                  value={limit}
                  onChange={(e) => setLimit(Number(e.target.value))}
                  className='border border-gray-200 rounded px-2 py-1 text-xs text-gray-600 outline-none focus:border-[#f85606]'
                >
                  {sortoption.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Products */}
            <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3'>
              {isLoading || isFetching
                ? Array(8).fill(0).map((_, i) => (
                  <div key={i} className="bg-white rounded-lg border border-gray-200 animate-pulse">
                    <div className="bg-gray-100 h-44 rounded-t-lg"></div>
                    <div className='p-3 space-y-2'>
                      <div className="bg-gray-100 h-3 w-3/4 rounded"></div>
                      <div className="bg-gray-100 h-3 w-1/2 rounded"></div>
                    </div>
                  </div>
                ))
                : filteredProducts?.length === 0
                  ? (
                    <div className='col-span-4 text-center py-16'>
                      <p className='text-gray-400 text-sm'>No products found</p>
                      <Link href="/shop" className='text-[#f85606] text-sm mt-2 inline-block hover:underline'>
                        Clear filters
                      </Link>
                    </div>
                  )
                  : filteredProducts?.map((item) => (
                    <ProductCard key={item.id} data={item} />
                  ))
              }
            </div>

            <div className='mt-6'>
              <Pagination
                handlechange={(num) => setPageNum(num)}
                pageNum={pageNum}
                totalPage={totalPage}
              />
            </div>

          </div>
        </div>
      </div>
    </main>
  )
}

export default Shop