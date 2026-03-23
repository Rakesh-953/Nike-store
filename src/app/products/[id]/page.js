'use client';

import React, { use, useState, useEffect } from 'react';
import { products } from '@/data/products';
import ImageGallery from '@/components/products/ImageGallery';
import SizeSelector from '@/components/products/SizeSelector';
import { IoHeartOutline, IoHeart, IoBagAddOutline } from 'react-icons/io5';

import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';

const ProductDetail = ({ params: paramsPromise }) => {
  const params = use(paramsPromise);
  const { id } = params;
  const product = products.find(p => p.id === parseInt(id));
  const { addItem } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const [selectedSize, setSelectedSize] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const isFavorited = mounted ? isInWishlist(product.id) : false;

  if (!product) return <div className="pt-32 text-center">Product not found.</div>;

  const handleAddToBag = () => {
    if (!selectedSize) {
      alert("Please select a size");
      return;
    }
    addItem(product, selectedSize);
  };

  return (
    <div className="pt-32 pb-24 bg-nike-white dark:bg-nike-black min-h-screen">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Left: Gallery */}
          <div className="w-full lg:w-3/5">
            <ImageGallery images={product.images} />
          </div>

          {/* Right: Info */}
          <div className="w-full lg:w-2/5 space-y-8">
            <header className="space-y-2">
              <h1 className="font-inter font-black text-4xl md:text-5xl uppercase tracking-tighter leading-none">
                {product.name}
              </h1>
              <p className="font-outfit font-bold text-xl">${product.price}</p>
              <div className="flex items-center gap-2 pt-2">
                <span className="font-outfit text-sm text-nike-grey uppercase tracking-widest">{product.category}&apos;s {product.type}</span>
              </div>
            </header>

            <div className="space-y-6">
              {/* Size Selector with shared state */}
              <div className="space-y-4">
                <div className="flex justify-between items-center font-inter font-bold uppercase text-xs">
                  <span className="tracking-widest">Select Size</span>
                  <button className="text-nike-grey underline">Size Guide</button>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {[6, 7, 8, 9, 10, 11, 12, 13].map((size) => {
                    const isAvailable = product.sizes.includes(size);
                    return (
                      <button
                        key={size}
                        disabled={!isAvailable}
                        onClick={() => setSelectedSize(size)}
                        className={`py-4 border font-inter font-bold text-sm transition-all ${
                          !isAvailable 
                            ? 'bg-nike-grey/5 text-nike-grey/30 cursor-not-allowed border-transparent' 
                            : selectedSize === size 
                              ? 'border-nike-black bg-nike-black text-nike-white dark:border-nike-white dark:bg-nike-white dark:text-nike-black' 
                              : 'border-nike-grey/20 hover:border-nike-black dark:hover:border-nike-white'
                        }`}
                      >
                        M {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <button 
                  onClick={handleAddToBag}
                  className="w-full py-5 bg-nike-black dark:bg-nike-white text-nike-white dark:text-nike-black font-inter font-black uppercase tracking-[0.2em] text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-3 active:scale-[0.98]"
                >
                  <IoBagAddOutline className="text-xl" />
                  Add to Bag
                </button>
                <button 
                  onClick={() => toggleItem(product)}
                  className="w-full py-5 border border-nike-grey/30 font-inter font-black uppercase tracking-[0.2em] text-sm hover:border-nike-black dark:hover:border-nike-white transition-all flex items-center justify-center gap-3"
                >
                  {isFavorited ? <IoHeart className="text-xl text-nike-accent" /> : <IoHeartOutline className="text-xl" />}
                  {isFavorited ? 'Favourited' : 'Favourite'}
                </button>
              </div>

              <div className="pt-8 space-y-4">
                <p className="font-outfit text-nike-black dark:text-nike-white leading-relaxed">
                  {product.description}
                </p>
                <ul className="list-disc list-inside font-outfit text-sm text-nike-grey space-y-2">
                  <li>Shown: Dynamic Yellow/Black</li>
                  <li>Style: FJ3145-700</li>
                  <li>Country/Region of Origin: Vietnam</li>
                </ul>
              </div>

              {/* Mobile Sticky Bar Placeholder */}
              <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-nike-white/90 dark:bg-nike-black/90 backdrop-blur-md p-4 border-t border-nike-grey/10 z-50 flex gap-4">
                <button className="flex-grow py-4 bg-nike-black dark:bg-nike-white text-nike-white dark:text-nike-black font-inter font-black uppercase text-xs">
                  Add to Bag - ${product.price}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
