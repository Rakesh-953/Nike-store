'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { IoHeartOutline, IoHeart, IoAddOutline } from 'react-icons/io5';
import { useWishlistStore } from '@/store/useWishlistStore';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { toggleItem, isInWishlist } = useWishlistStore();
  
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const isFavorited = mounted ? isInWishlist(product.id) : false;

  const handleToggleFavorite = (e) => {
    e.preventDefault();
    toggleItem(product);
  };

  return (
    <motion.div 
      className="group relative w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-nike-grey/10 aspect-square sm:aspect-[4/5]">
        <Link href={`/products/${product.id}`}>
          <Image 
            src={isHovered ? (product.hoverImage || (product.images && product.images[1]) || (product.image)) : (product.image || (product.images && product.images[0]))} 
            alt={product.name}
            fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
        
        {/* Badges */}
        {product.featured && (
          <span className="absolute top-4 left-4 bg-nike-accent text-nike-black font-inter font-bold uppercase text-[10px] px-2 py-1 z-10">
            Highly Desired
          </span>
        )}

        {/* Quick Actions */}
        <div className="absolute inset-x-4 bottom-4 flex justify-between items-end opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <button 
            onClick={handleToggleFavorite}
            className="bg-nike-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform"
          >
            {isFavorited ? (
              <IoHeart className="text-xl text-nike-accent" />
            ) : (
              <IoHeartOutline className="text-xl text-nike-black" />
            )}
          </button>
          <button className="bg-nike-black text-nike-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center gap-2">
            <IoAddOutline className="text-xl" />
            <span className="font-inter font-bold text-xs pr-2 hidden sm:block">Quick Add</span>
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="mt-4 space-y-1">
        <div className="flex justify-between items-start">
          <Link href={`/products/${product.id}`} className="font-outfit font-bold text-sm tracking-tight text-nike-black dark:text-nike-white hover:text-nike-grey transition-colors">
            {product.name}
          </Link>
          <span className="font-inter font-bold text-sm dark:text-nike-white">${product.price}</span>
        </div>
        <p className="font-outfit text-nike-grey text-xs uppercase tracking-wider">{product.category}</p>
        {product.colors && product.colors.length > 0 && typeof product.colors[0] === 'string' && product.colors[0].startsWith('#') && (
          <div className="flex gap-1 pt-1">
            {product.colors.map((color, i) => (
              <div key={i} className="w-2 h-2 rounded-full border border-nike-grey/20 shadow-sm" style={{ backgroundColor: color }} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProductCard;
