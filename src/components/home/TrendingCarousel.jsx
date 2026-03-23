'use client';

import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../products/ProductCard';
import { products } from '@/data/products';

const TrendingCarousel = () => {
  const [width, setWidth] = useState(0);
  const carousel = useRef();

  useEffect(() => {
    if (carousel.current) {
      setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
    }
  }, []);

  const featuredProducts = products.filter(p => p.featured);

  return (
    <section className="py-24 bg-nike-white dark:bg-nike-black overflow-hidden">
      <div className="container mx-auto px-6 mb-12 flex justify-between items-end">
        <h2 className="font-inter font-black text-4xl uppercase">
          Trending <br /> <span className="text-nike-grey opacity-50">Right Now</span>
        </h2>
        <div className="flex gap-4">
          <button className="hidden sm:block font-inter font-bold uppercase text-xs tracking-widest hover:text-nike-grey transition-colors underline underline-offset-8">
            Shop All
          </button>
        </div>
      </div>

      <motion.div ref={carousel} className="container mx-auto px-6 cursor-grab active:cursor-grabbing">
        <motion.div 
          drag="x" 
          dragConstraints={{ right: 0, left: -width }}
          className="flex gap-6"
        >
          {featuredProducts.map((product) => (
            <motion.div key={product.id} className="min-w-[280px] sm:min-w-[400px]">
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default TrendingCarousel;
