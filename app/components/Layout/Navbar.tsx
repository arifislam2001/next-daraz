"use client"
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { FaRegUser } from 'react-icons/fa';
import { GiShoppingCart } from 'react-icons/gi';
import { GoHeart } from 'react-icons/go';
import { IoSearch } from 'react-icons/io5';
import { useRouter } from 'next/navigation';
import Button from '../Ui/Button';
import { useLazySearchProductsQuery } from '@/app/Services/api';

const Navbar = () => {
    const router = useRouter();
    const [search, setSearch] = useState("");
    const [showDropdown, setShowDropdown] = useState(false);
    const [user, setUser] = useState(null);
    const [cartCount, setCartCount] = useState(0);

    const [searchTrigger, { data: searchData }] = useLazySearchProductsQuery();

    useEffect(() => {
        try {
            setUser(JSON.parse(localStorage.getItem("user")) || null);
        } catch { setUser(null); }
        const syncUser = () => {
            try { setUser(JSON.parse(localStorage.getItem("user")) || null); }
            catch { setUser(null); }
        };
        window.addEventListener("storage", syncUser);
        return () => window.removeEventListener("storage", syncUser);
    }, []);

    useEffect(() => {
        const updateCount = () => {
            try {
                const items = JSON.parse(localStorage.getItem('cartProducts')) || [];
                setCartCount(items.length);
            } catch { setCartCount(0); }
        };
        updateCount();
        window.addEventListener('storage', updateCount);
        return () => window.removeEventListener('storage', updateCount);
    }, []);

    useEffect(() => {
        const delay = setTimeout(() => {
            if (search.trim()) { searchTrigger(search); setShowDropdown(true); }
            else { setShowDropdown(false); }
        }, 1000);
        return () => clearTimeout(delay);
    }, [search]);

    const handleSearch = (e) => setSearch(e.target.value);

    const handleKeyDown = async (e) => {
        if (e.key === "Enter" && search.trim()) {
            const result = await searchTrigger(search);
            const firstProduct = result?.data?.products?.[0];
            if (firstProduct) {
                setSearch(""); setShowDropdown(false);
                router.push(`/shop/${firstProduct.id}`);
            }
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        router.push("/login");
    };

    return (
        <header>
            {/* Top bar */}
            <div className='bg-[#f85606]'>
                <nav className='py-3'>
                    <div className="container flex justify-between flex-wrap md:flex-nowrap gap-4 items-center">

                        {/* Logo */}
                        <Link href="/" className='order-1'>
                            <img src="/nirvoya.png" alt="" className='brightness-0 invert h-8' />
                        </Link>

                        {/* Search */}
                        <div className='relative flex bg-white h-fit items-center rounded overflow-hidden w-full md:max-w-md xl:max-w-3xl order-3 md:order-2'>
                            <input
                                value={search}
                                onChange={handleSearch}
                                onKeyDown={handleKeyDown}
                                placeholder="Search in Daraz..."
                                className='border-none w-full bg-transparent px-4 py-2.5 outline-none text-gray-700 placeholder-gray-400 text-sm'
                            />
                            <button
                                className='bg-[#f85606] hover:bg-[#e04d05] transition-colors px-5 py-2.5 text-white text-xl'
                                onClick={async () => {
                                    if (search.trim()) {
                                        const result = await searchTrigger(search);
                                        const firstProduct = result?.data?.products?.[0];
                                        if (firstProduct) {
                                            setSearch(""); setShowDropdown(false);
                                            router.push(`/shop/${firstProduct.id}`);
                                        }
                                    }
                                }}
                            >
                                <IoSearch />
                            </button>

                            {/* Dropdown */}
                            {showDropdown && (
                                searchData?.products?.length > 0 ? (
                                    <div className="absolute top-full left-0 w-full bg-white shadow-xl z-[9999] rounded-b-lg mt-0 border border-gray-100">
                                        <div className="px-4 pt-3 pb-2">
                                            <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">
                                                Search Results
                                            </p>
                                        </div>
                                        <div className="max-h-[340px] overflow-y-auto px-4 pb-4">
                                            <div className="grid grid-cols-3 gap-2">
                                                {searchData.products.map((item) => (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => {
                                                            setSearch(""); setShowDropdown(false);
                                                            router.push(`/shop/${item.id}`);
                                                        }}
                                                        className="border border-gray-100 rounded-lg p-2 cursor-pointer hover:border-[#f8560633] hover:bg-orange-50 transition-all text-center group"
                                                    >
                                                        <div className="bg-gray-50 group-hover:bg-orange-50 transition-colors rounded-lg h-[72px] flex items-center justify-center mb-2">
                                                            <img
                                                                src={item.thumbnail}
                                                                alt={item.title}
                                                                className="h-16 w-full object-contain"
                                                            />
                                                        </div>
                                                        <p className="text-[11px] font-medium truncate text-gray-800">
                                                            {item.title}
                                                        </p>
                                                        <p className="text-[11px] text-[#f85606] font-semibold mt-0.5">
                                                            ৳{item.price}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="absolute top-full left-0 w-full bg-white shadow-xl z-[9999] rounded-b-lg border border-gray-100 px-4 py-6 text-center">
                                        <p className="text-sm text-gray-400">No results for "<span className="text-gray-600 font-medium">{search}</span>"</p>
                                    </div>
                                )
                            )}
                        </div>

                        {/* Icons */}
                        <div className='flex md:gap-6 gap-4 order-2 md:order-3 items-center'>
                            {user ? (
                                <div className='flex items-center gap-3'>
                                    <div className='flex gap-1.5 items-center'>
                                        <div className='w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-sm font-medium'>
                                            {user.firstName?.charAt(0).toUpperCase()}
                                        </div>
                                        <span className='hidden md:block text-sm text-white'>
                                            {user.firstName}
                                        </span>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className='text-sm text-white/70 hover:text-white hidden md:block transition-colors'
                                    >
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                <Link href="/login" className='text-white flex gap-1.5 items-center hover:text-white/80 transition-colors'>
                                    <FaRegUser className='text-xl' />
                                    <span className='hidden md:block text-sm'>Login</span>
                                </Link>
                            )}

                            <Link href="/api" className='text-white flex items-center gap-1.5 hover:text-white/80 transition-colors'>
                                <GoHeart className='text-xl' />
                                <span className='hidden md:block text-sm'>Wishlist</span>
                            </Link>

                            <Link href="/cart" className='text-white flex items-center gap-1.5 hover:text-white/80 transition-colors'>
                                <GiShoppingCart className='text-2xl' />
                                <span className='hidden md:block text-sm'>Cart</span>
                                <span className='bg-white text-[#f85606] w-5 h-5 flex items-center rounded-full justify-center text-xs font-semibold'>
                                    {cartCount}
                                </span>
                            </Link>
                        </div>

                    </div>
                </nav>
            </div>

            {/* Bottom nav bar */}
            <div className='bg-white border-b border-gray-200 hidden md:block'>
                <div className="container">
                    <div className='flex gap-6 py-2'>
                        {["Flash Sale", "Electronics", "Fashion", "Home & Living", "Sports", "Beauty", "Groceries"].map((item) => (
                            <Link
                                key={item}
                                href={`/shop?category=${item.toLowerCase()}`}
                                className='text-sm text-gray-600 hover:text-[#f85606] transition-colors whitespace-nowrap py-1 border-b-2 border-transparent hover:border-[#f85606]'
                            >
                                {item}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;