'use client';

import { useState } from 'react';

const SizeSelector = ({ sizes }) => {
  const [selectedSize, setSelectedSize] = useState(null);

  const allSizes = [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 13];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center font-inter font-bold uppercase text-xs">
        <span className="tracking-widest">Select Size</span>
        <button className="text-nike-grey underline">Size Guide</button>
      </div>
      
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {allSizes.map((size) => {
          const isAvailable = sizes.includes(size);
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
      
      {selectedSize && (
        <p className="font-outfit text-xs text-nike-accent font-bold">Size M {selectedSize} selected.</p>
      )}
    </div>
  );
};

export default SizeSelector;
