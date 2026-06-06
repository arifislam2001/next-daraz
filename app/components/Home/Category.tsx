import React from 'react'
import { FaChevronRight } from 'react-icons/fa'
import Link from 'next/link';

async function getCategories() {
  const res = await fetch('https://dummyjson.com/products/category-list', {
    cache: 'force-cache'
  });
  return res.json();
}

const Catagory = async () => {
  const categories = await getCategories();

  return (
    <section className='bg-[#f5f5f5] py-6'>
      <div className="container">

        {/* Section Header */}
        <div className='flex items-center justify-between mb-4'>
          <div className='flex items-center gap-3'>
            <div className='w-1 h-6 bg-[#f85606] rounded-full'></div>
            <h2 className='text-gray-800 text-lg font-medium'>Shop by Category</h2>
          </div>
          <Link href="/shop" className='text-sm text-[#f85606] hover:underline'>
            See All
          </Link>
        </div>

        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3'>
          {categories.map((item) => (
            <Link
              key={item}
              href={`/shop?category=${item}`}
              className='flex bg-white p-3 items-center rounded-lg border border-gray-200 hover:border-[#f8560655] hover:shadow-sm transition-all duration-200 group'
            >
              <p className='pl-1 pr-3 text-gray-600 text-sm capitalize group-hover:text-[#f85606] transition-colors'>
                {item}
              </p>
              <FaChevronRight className='ml-auto text-gray-300 group-hover:text-[#f85606] transition-colors text-xs' />
            </Link>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Catagory