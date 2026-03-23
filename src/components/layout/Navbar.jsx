'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { IoSearchOutline, IoCartOutline, IoHeartOutline, IoMenuOutline, IoCloseOutline, IoMoonOutline, IoSunnyOutline } from 'react-icons/io5';
import { useThemeStore } from '@/store/useThemeStore';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';

import Logo from './Logo';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDarkMode, toggleDarkMode } = useThemeStore();
  const cartItemCount = useCartStore((state) => state.getItemCount());
  const wishlistItemCount = useWishlistStore((state) => state.getItemCount());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'New & Featured', href: '/products?category=new' },
    { name: 'Men', href: '/products?category=men' },
    { name: 'Women', href: '/products?category=women' },
    { name: 'Kids', href: '/products?category=kids' },
    { name: 'Jordan', href: '/products?category=jordan' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Utility Bar (Optional but good for completeness, omitting if not in screenshot) */}
      
      {/* Main Navbar */}
      <nav className={`transition-all duration-300 ${
        isScrolled ? 'bg-nike-white/95 dark:bg-nike-black/95 backdrop-blur-md shadow-sm' : 'bg-nike-white dark:bg-nike-black'
      } py-2 border-b border-nike-grey/10 text-nike-black dark:text-nike-white`}>
        <div className="container mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-4 lg:gap-8 min-w-0">
          <Link href="/" className="hover:opacity-70 transition-opacity pl-4 sm:pl-6 block py-2">
            <Logo className="w-16 h-8 sm:w-20 sm:h-10" />
          </Link>
        </div>
   {/* Desktop Nav - Centered */}
          <ul className="hidden md:flex items-center gap-6 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href} 
                  className="font-inter font-medium text-[15px] hover:opacity-60 transition-colors whitespace-nowrap"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Icons & Search */}
          <div className="flex items-center gap-2">
            {/* Search Bar */}
            <div className="hidden lg:flex items-center bg-[#F5F5F5] dark:bg-zinc-800 rounded-full px-4 py-2 group">
              <IoSearchOutline className="text-xl text-black dark:text-white group-hover:opacity-70" />
              <input 
                type="text" 
                placeholder="Search" 
                className="bg-transparent border-none outline-none ml-2 w-32 focus:w-48 transition-all font-outfit text-sm text-black dark:text-white placeholder:text-zinc-400"
              />
            </div>

            <div className="flex items-center">
              <button 
                onClick={toggleDarkMode} 
                className="p-3 hover:bg-nike-grey/10 rounded-full transition-colors hidden sm:block"
                title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {isDarkMode ? <IoSunnyOutline className="text-2xl" /> : <IoMoonOutline className="text-2xl" />}
              </button>

              <Link href="/wishlist" className="p-3 hover:bg-nike-grey/10 rounded-full transition-colors relative">
                <IoHeartOutline className="text-2xl" />
                {mounted && wishlistItemCount > 0 && (
                  <span className="absolute top-2 right-2 bg-nike-accent text-nike-black text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlistItemCount}
                  </span>
                )}
              </Link>

              <Link href="/cart" className="p-3 hover:bg-nike-grey/10 rounded-full transition-colors relative">
                <span className="sr-only">Bag</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-2xl">
                  <path d="M6 8V6a6 6 0 1 1 12 0v2M4 8h16l1 13H3L4 8z" />
                </svg>
                {mounted && cartItemCount > 0 && (
                  <span className="absolute top-2 right-2 bg-nike-black dark:bg-nike-white text-nike-white dark:text-nike-black text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Toggle */}
              <button 
                className="md:hidden p-3 hover:bg-nike-grey/10 rounded-full transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <IoCloseOutline className="text-2xl" /> : <IoMenuOutline className="text-2xl" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Promo Bar */}
      <div className="bg-[#F5F5F5] dark:bg-zinc-900 py-3 text-center border-b border-nike-grey/10 text-nike-black dark:text-nike-white">
        <p className="font-outfit text-xs md:text-sm font-medium tracking-tight">
          Get Free Delivery in 2-4 days. Easy Returns & Size Exchanges. <button className="underline font-bold hover:opacity-70 transition-colors mx-1">Shop Now</button>
        </p>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 top-[110px] bg-nike-white dark:bg-nike-black z-40 md:hidden p-8"
          >
            <ul className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-inter font-black text-4xl uppercase tracking-tighter"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
